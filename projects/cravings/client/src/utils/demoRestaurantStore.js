import { bhopalRestaurants } from "../data/bhopalRestaurants";

const DEMO_RESTAURANT_KEY = "cravings_demo_restaurant_profile";
const DEMO_MENU_KEY = "cravings_demo_menu_items";

const inferPriceTier = (priceForTwo) => {
  const num = Number(priceForTwo) || 0;
  if (num < 500) return "Budget";
  if (num <= 1200) return "Mid-Range";
  return "Premium";
};

const inferGroupCategories = (maxGroupSize) => {
  const cap = Number(maxGroupSize) || 4;
  const groups = ["Solo / Couple"];
  if (cap >= 3) groups.push("Small Group");
  if (cap >= 7) groups.push("Large Group");
  return groups;
};

const normalizeDietaryTags = (restaurantType, cuisineTypesStr, menuItems = []) => {
  const tags = new Set();
  const type = (restaurantType || "").toLowerCase();
  const cuisines = (cuisineTypesStr || "").toLowerCase();

  if (type === "veg") tags.add("Veg");
  else if (type === "non-veg") tags.add("Non-Veg");
  else if (type === "jain") {
    tags.add("Veg");
    tags.add("Jain");
  } else if (type === "vegan") tags.add("Veg");
  else if (type === "both") {
    tags.add("Non-Veg");
    tags.add("Veg");
  }

  if (cuisines.includes("non-veg")) tags.add("Non-Veg");
  if (cuisines.includes("veg") && !cuisines.includes("non-veg")) tags.add("Veg");
  if (cuisines.includes("jain")) tags.add("Jain");
  if (cuisines.includes("kabab") || cuisines.includes("grill") || cuisines.includes("tandoor")) {
    tags.add("Kabab & Grill");
  }
  if (cuisines.includes("mughlai") || cuisines.includes("biryani")) {
    tags.add("Mughlai / Biryani");
  }
  if (cuisines.includes("cafe") || cuisines.includes("continental")) {
    tags.add("Cafe & Continental");
  }

  menuItems.forEach((item) => {
    if (item.foodType === "Non-Vegetarian") tags.add("Non-Veg");
    if (item.foodType === "Vegetarian") tags.add("Veg");
    if ((item.itemName || "").toLowerCase().includes("kabab")) tags.add("Kabab & Grill");
  });

  if (tags.size === 0) tags.add("Non-Veg");
  return Array.from(tags);
};

export const getDemoMenuItems = () => {
  try {
    const raw = localStorage.getItem(DEMO_MENU_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveDemoMenuItems = (items) => {
  localStorage.setItem(DEMO_MENU_KEY, JSON.stringify(items));
  return items;
};

export const addDemoMenuItem = (item) => {
  const existing = getDemoMenuItems();
  const newItem = {
    _id: `demo-item-${Date.now()}`,
    itemName: item.itemName,
    description: item.description,
    price: Number(item.price) || 0,
    category: item.category || "Main Course",
    foodType: item.foodType || "Non-Vegetarian",
    status: item.status || "available",
    isTopRated: Boolean(item.isTopRated),
    isRecommended: Boolean(item.isRecommended),
    isNew: item.isNew !== false,
    isDeleted: false,
    image: {
      url:
        item.imageUrl ||
        "https://placehold.co/300x200/bd775c/ffffff?text=" +
          encodeURIComponent(item.itemName || "Dish"),
    },
  };
  const updated = [newItem, ...existing];
  saveDemoMenuItems(updated);
  return newItem;
};

export const getDemoRestaurantProfile = () => {
  try {
    const raw = localStorage.getItem(DEMO_RESTAURANT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveDemoRestaurantProfile = (form) => {
  const payload = {
    restaurantName: form.restaurantName?.trim() || "Bhopal Kitchen",
    description:
      form.description?.trim() ||
      "Freshly prepared specialties crafted for Bhopal food lovers.",
    restaurantType: form.restaurantType || "both",
    cuisineTypes: (form.cuisineTypes || "Non-Veg, Kabab, Mughlai")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    contactDetails: {
      email: form.contactEmail || "owner@cravings.in",
      phone: form.contactPhone || "+91 98765 43210",
    },
    servingHours: {
      openingTime: form.openingTime || "12:00",
      closingTime: form.closingTime || "23:30",
    },
    area: form.area || "MP Nagar",
    address: form.address?.trim() || `${form.area || "MP Nagar"}, Bhopal`,
    ambience: form.ambience || "Family Dining",
    priceForTwo: Number(form.priceForTwo) || 750,
    maxGroupSize: Number(form.maxGroupSize) || 8,
    seatsVacant: form.seatsVacant !== false,
    openSeats: form.seatsVacant === false ? 0 : Number(form.openSeats) || 10,
  };
  localStorage.setItem(DEMO_RESTAURANT_KEY, JSON.stringify(payload));
  sessionStorage.setItem("cravingRestaurant", JSON.stringify(payload));
  return payload;
};

export const getAllBhopalRestaurants = () => {
  const custom = getDemoRestaurantProfile();
  if (!custom || !custom.restaurantName) {
    return bhopalRestaurants;
  }

  const demoMenu = getDemoMenuItems().filter((i) => !i.isDeleted);
  const signatureDishes =
    demoMenu.length > 0
      ? demoMenu.map((item) => ({
          name: item.itemName,
          price: Number(item.price) || 250,
          type: item.foodType === "Non-Vegetarian" ? "Non-Veg" : "Veg",
          isBestseller: item.isTopRated || item.isRecommended || true,
        }))
      : [
          {
            name: "Chef Special Kabab Platter",
            price: 340,
            type: custom.restaurantType === "veg" ? "Veg" : "Non-Veg",
            isBestseller: true,
          },
        ];

  const cuisineStr = (custom.cuisineTypes || []).join(", ");
  const customCard = {
    id: "bpl-custom-live",
    name: custom.restaurantName,
    area: custom.area || "MP Nagar",
    address: custom.address || `${custom.area || "MP Nagar"}, Bhopal`,
    dietaryTags: normalizeDietaryTags(custom.restaurantType, cuisineStr, demoMenu),
    cuisines: custom.cuisineTypes?.length ? custom.cuisineTypes : ["Mughlai", "Kabab"],
    priceForTwo: Number(custom.priceForTwo) || 750,
    priceTier: inferPriceTier(custom.priceForTwo),
    ambience: custom.ambience || "Family Dining",
    maxGroupSize: Number(custom.maxGroupSize) || 8,
    maxTableSize: Math.min(Number(custom.maxGroupSize) || 8, 8),
    groupCategories: inferGroupCategories(custom.maxGroupSize),
    vacancyStatus: custom.seatsVacant === false ? "full" : "vacant",
    openSeats: custom.seatsVacant === false ? 0 : Number(custom.openSeats) || 10,
    openTables: custom.seatsVacant === false ? 0 : 3,
    waitTimeMins: custom.seatsVacant === false ? 20 : 0,
    rating: 4.8,
    reviewCount: 128,
    openHours: `${custom.servingHours?.openingTime || "12:00"} – ${
      custom.servingHours?.closingTime || "23:30"
    }`,
    isTopRated: true,
    isRecommended: true,
    isTrending: true,
    moodTags: ["Newly Added", custom.ambience || "Family Dining", "Live Menu"],
    highlights: ["Live Restaurant Profile", `${custom.area || "MP Nagar"} Venue`, "Active Catalog"],
    signatureDishes,
  };

  return [customCard, ...bhopalRestaurants];
};
