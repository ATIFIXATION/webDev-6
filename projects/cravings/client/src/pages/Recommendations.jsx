import { useMemo, useState } from "react";
import {
  FaSearch,
  FaStar,
  FaMapMarkerAlt,
  FaUsers,
  FaChair,
  FaClock,
  FaUtensils,
  FaSlidersH,
  FaTimes,
  FaRedo,
  FaCheckCircle,
  FaFire,
} from "react-icons/fa";
import { MdRestaurantMenu, MdOutlineCleaningServices } from "react-icons/md";
import toast from "react-hot-toast";
import {
  AMBIENCE_OPTIONS,
  BHOPAL_AREAS,
  FOOD_TYPE_OPTIONS,
  GROUP_SIZE_OPTIONS,
  PRICE_RANGE_OPTIONS,
  QUICK_SUGGESTION_CHIPS,
  VACANCY_OPTIONS,
} from "../data/bhopalRestaurants";
import { getAllBhopalRestaurants } from "../utils/demoRestaurantStore";
import { getRecommendedRestaurants } from "../utils/recommendationEngine";

const DEFAULT_FILTERS = {
  query: "",
  foodType: "All",
  priceTier: "All",
  maxPrice: 2000,
  ambience: "All",
  groupCategory: "All",
  guestCount: 2,
  vacancyFilter: "All",
  area: "All",
  sortBy: "best_match",
};

const getVacancyBadge = (restaurant) => {
  if (restaurant.vacancyStatus === "vacant") {
    return {
      text: `Vacant — ${restaurant.openSeats} seats open (${restaurant.openTables} tables)`,
      shortText: `${restaurant.openSeats} seats open`,
      classes: "bg-emerald-50 text-emerald-800 border border-emerald-200",
      dot: "bg-emerald-500",
    };
  }
  if (restaurant.vacancyStatus === "waitlist") {
    return {
      text: `Limited — ${restaurant.openSeats} seats (~${restaurant.waitTimeMins} min wait)`,
      shortText: `Waitlist ~${restaurant.waitTimeMins}m`,
      classes: "bg-amber-50 text-amber-800 border border-amber-200",
      dot: "bg-amber-500",
    };
  }
  return {
    text: `Full — ~${restaurant.waitTimeMins} min wait`,
    shortText: `Full (~${restaurant.waitTimeMins}m wait)`,
    classes: "bg-rose-50 text-rose-800 border border-rose-200",
    dot: "bg-rose-500",
  };
};

const getHeaderGradient = (ambience) => {
  switch (ambience) {
    case "Rooftop / Lounge":
      return "from-[#3b3129] via-[#6e3b26] to-[#bd775c]";
    case "Traditional / Heritage":
      return "from-[#5c2c16] via-[#8b4a28] to-[#c96a38]";
    case "Family Dining":
      return "from-[#7a3f24] via-[#bd775c] to-[#e08e42]";
    case "Cozy / Aesthetic":
      return "from-[#4a372d] via-[#7a6b5d] to-[#bd775c]";
    default:
      return "from-[#9a441e] via-[#c95f31] to-[#e08e42]";
  }
};

const Recommendations = () => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const allRestaurants = useMemo(() => getAllBhopalRestaurants(), []);

  const recommendedRestaurants = useMemo(
    () => getRecommendedRestaurants(allRestaurants, filters),
    [allRestaurants, filters],
  );

  const vacantCount = useMemo(
    () => recommendedRestaurants.filter((r) => r.vacancyStatus === "vacant").length,
    [recommendedRestaurants],
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.query.trim()) count += 1;
    if (filters.foodType !== "All") count += 1;
    if (filters.priceTier !== "All") count += 1;
    if (filters.maxPrice < 2000) count += 1;
    if (filters.ambience !== "All") count += 1;
    if (filters.groupCategory !== "All") count += 1;
    if (filters.guestCount !== 2) count += 1;
    if (filters.vacancyFilter !== "All") count += 1;
    if (filters.area !== "All") count += 1;
    return count;
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleQuickChip = (chip) => {
    if (chip.type === "query") {
      setFilters((prev) => ({
        ...prev,
        query: prev.query.toLowerCase() === chip.value ? "" : chip.value,
      }));
    } else if (chip.type === "food") {
      setFilters((prev) => ({
        ...prev,
        foodType: prev.foodType === chip.value ? "All" : chip.value,
      }));
    } else if (chip.type === "ambience") {
      setFilters((prev) => ({
        ...prev,
        ambience: prev.ambience === chip.value ? "All" : chip.value,
      }));
    } else if (chip.type === "price") {
      setFilters((prev) => ({
        ...prev,
        priceTier: prev.priceTier === chip.value ? "All" : chip.value,
      }));
    } else if (chip.type === "vacancy") {
      setFilters((prev) => ({
        ...prev,
        vacancyFilter: prev.vacancyFilter === chip.value ? "All" : chip.value,
      }));
    }
  };

  const isChipActive = (chip) => {
    if (chip.type === "query") return filters.query.toLowerCase() === chip.value;
    if (chip.type === "food") return filters.foodType === chip.value;
    if (chip.type === "ambience") return filters.ambience === chip.value;
    if (chip.type === "price") return filters.priceTier === chip.value;
    if (chip.type === "vacancy") return filters.vacancyFilter === chip.value;
    return false;
  };

  const handleGroupCategorySelect = (groupId) => {
    let nextGuests = filters.guestCount;
    if (groupId === "Solo / Couple") nextGuests = 2;
    else if (groupId === "Small Group" && nextGuests < 3) nextGuests = 4;
    else if (groupId === "Large Group" && nextGuests < 7) nextGuests = 8;

    setFilters((prev) => ({
      ...prev,
      groupCategory: groupId,
      guestCount: nextGuests,
    }));
  };

  const handleDemoReserve = (restaurant) => {
    if (restaurant.vacancyStatus === "vacant" && restaurant.openSeats >= filters.guestCount) {
      toast.success(
        `Table fit confirmed for ${filters.guestCount} guests at ${restaurant.name} (${restaurant.area})!`,
      );
    } else if (restaurant.vacancyStatus === "vacant") {
      toast(
        `${restaurant.name} currently has ${restaurant.openSeats} open seats (supports up to ${restaurant.maxGroupSize} guests with prior seating).`,
        { icon: "🪑" },
      );
    } else {
      toast(
        `${restaurant.name} is on a ~${restaurant.waitTimeMins} min waitlist for ${filters.guestCount} guests.`,
        { icon: "⏳" },
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] text-[#2b1d15] pb-16">
      {/* Hero / Search Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3b3129] via-[#5d3624] to-[#bd775c] text-white py-12 px-4 sm:px-8 shadow-md">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#e08e42]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#eb7340]/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold tracking-wide uppercase border border-white/20">
              <FaMapMarkerAlt className="text-[#ffb347]" /> Bhopal City Discovery Engine
            </span>
            <span className="text-xs sm:text-sm text-orange-100 font-medium">
              Instant offline-ready dataset • {allRestaurants.length} Curated Bhopal Venues
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Find Your Next Craving in Bhopal
          </h1>
          <p className="mt-2 text-sm sm:text-base text-orange-100/90 max-w-2xl">
            Filter instantly by dietary preference, dish cravings like <em>kabab</em> or{" "}
            <em>biryani</em>, price for two, dining ambience, group size, and live seat vacancy.
          </p>

          {/* Search Bar */}
          <div className="mt-6 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7a6b5d]" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => updateFilter("query", e.target.value)}
                placeholder="Try 'non-veg', 'kabab', 'biryani', 'rooftop', 'Jain', or 'MP Nagar'..."
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#fffaf5] text-[#2b1d15] placeholder:text-[#7a6b5d] border border-[#eadfce] shadow-lg focus:outline-none focus:ring-2 focus:ring-[#e08e42]"
              />
              {filters.query && (
                <button
                  type="button"
                  onClick={() => updateFilter("query", "")}
                  aria-label="Clear search query"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7a6b5d] hover:text-[#2b1d15] p-1"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileFilters((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#eb7340] hover:bg-[#d86130] text-white font-semibold shadow-lg transition"
            >
              <FaSlidersH />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
            </button>
          </div>

          {/* Quick Suggestion Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-orange-100/80 mr-1 font-medium">Quick Cravings:</span>
            {QUICK_SUGGESTION_CHIPS.map((chip) => {
              const active = isChipActive(chip);
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => handleQuickChip(chip)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                    active
                      ? "bg-[#e08e42] text-[#2b1d15] border-[#ffb347] shadow-md"
                      : "bg-white/12 text-white border-white/25 hover:bg-white/25"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Filter Sidebar */}
        <aside
          className={`lg:col-span-4 xl:col-span-3 ${
            showMobileFilters ? "block" : "hidden lg:block"
          }`}
        >
          <div className="bg-[#f7efe6] border border-[#eadfce] rounded-3xl p-5 shadow-sm lg:sticky lg:top-24 space-y-5">
            <div className="flex items-center justify-between border-b border-[#eadfce] pb-3">
              <div className="flex items-center gap-2">
                <FaSlidersH className="text-[#bd775c]" />
                <h2 className="text-lg font-bold">Recommendation Filters</h2>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#873128] hover:underline"
              >
                <FaRedo className="text-[11px]" /> Reset
              </button>
            </div>

            {/* 1. Food / Dietary & Dish Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#7a6b5d] mb-2">
                Food & Dietary Type
              </label>
              <div className="flex flex-wrap gap-1.5">
                {FOOD_TYPE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateFilter("foodType", option)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                      filters.foodType === option
                        ? "bg-[#bd775c] text-white border-[#bd775c] shadow-sm"
                        : "bg-[#fffaf5] text-[#2b1d15] border-[#eadfce] hover:border-[#bd775c]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Price Range & Max Budget */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#7a6b5d]">
                  Price for Two
                </label>
                <span className="text-xs font-bold text-[#bd775c]">
                  Up to ₹{filters.maxPrice}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 mb-3">
                {PRICE_RANGE_OPTIONS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => updateFilter("priceTier", tier.id)}
                    className={`p-2 rounded-xl text-left border transition ${
                      filters.priceTier === tier.id
                        ? "bg-[#bd775c] text-white border-[#bd775c]"
                        : "bg-[#fffaf5] text-[#2b1d15] border-[#eadfce] hover:border-[#bd775c]"
                    }`}
                  >
                    <div className="text-xs font-semibold">{tier.label}</div>
                    <div
                      className={`text-[10px] ${
                        filters.priceTier === tier.id ? "text-orange-100" : "text-[#7a6b5d]"
                      }`}
                    >
                      {tier.sub}
                    </div>
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={350}
                max={2000}
                step={50}
                value={filters.maxPrice}
                onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
                className="w-full accent-[#bd775c] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#7a6b5d]">
                <span>₹350</span>
                <span>₹1,000</span>
                <span>₹2,000</span>
              </div>
            </div>

            {/* 3. Ambience Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#7a6b5d] mb-2">
                Ambience Style
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AMBIENCE_OPTIONS.map((amb) => (
                  <button
                    key={amb}
                    type="button"
                    onClick={() => updateFilter("ambience", amb)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                      filters.ambience === amb
                        ? "bg-[#3b3129] text-white border-[#3b3129]"
                        : "bg-[#fffaf5] text-[#2b1d15] border-[#eadfce] hover:border-[#3b3129]"
                    }`}
                  >
                    {amb}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Group Size / Guests */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#7a6b5d]">
                  Group Size & Guests
                </label>
                <div className="inline-flex items-center gap-2 bg-[#fffaf5] border border-[#eadfce] rounded-lg px-2 py-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      updateFilter("guestCount", Math.max(1, filters.guestCount - 1))
                    }
                    className="text-sm font-bold text-[#bd775c] px-1"
                    aria-label="Decrease guests"
                  >
                    −
                  </button>
                  <span className="text-xs font-bold min-w-[56px] text-center">
                    {filters.guestCount} {filters.guestCount === 1 ? "Guest" : "Guests"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateFilter("guestCount", Math.min(20, filters.guestCount + 1))
                    }
                    className="text-sm font-bold text-[#bd775c] px-1"
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {GROUP_SIZE_OPTIONS.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => handleGroupCategorySelect(grp.id)}
                    className={`p-2 rounded-xl text-left border transition ${
                      filters.groupCategory === grp.id
                        ? "bg-[#bd775c] text-white border-[#bd775c]"
                        : "bg-[#fffaf5] text-[#2b1d15] border-[#eadfce] hover:border-[#bd775c]"
                    }`}
                  >
                    <div className="text-xs font-semibold">{grp.label}</div>
                    <div
                      className={`text-[10px] ${
                        filters.groupCategory === grp.id ? "text-orange-100" : "text-[#7a6b5d]"
                      }`}
                    >
                      {grp.range}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Seat Vacancy */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#7a6b5d] mb-2">
                Seat Vacancy Status
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {VACANCY_OPTIONS.map((vac) => (
                  <button
                    key={vac.id}
                    type="button"
                    onClick={() => updateFilter("vacancyFilter", vac.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border transition flex items-center justify-between ${
                      filters.vacancyFilter === vac.id
                        ? "bg-emerald-700 text-white border-emerald-700"
                        : "bg-[#fffaf5] text-[#2b1d15] border-[#eadfce] hover:border-emerald-600"
                    }`}
                  >
                    <span>{vac.label}</span>
                    {filters.vacancyFilter === vac.id && <FaCheckCircle />}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Bhopal Locality */}
            <div>
              <label
                htmlFor="bhopal-area"
                className="block text-xs font-bold uppercase tracking-wider text-[#7a6b5d] mb-2"
              >
                Bhopal Area / Locality
              </label>
              <select
                id="bhopal-area"
                value={filters.area}
                onChange={(e) => updateFilter("area", e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#fffaf5] border border-[#eadfce] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#bd775c]"
              >
                <option value="All">All Bhopal Areas</option>
                {BHOPAL_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Results Area */}
        <main className="lg:col-span-8 xl:col-span-9">
          {/* Top Results Bar */}
          <div className="bg-[#f7efe6] border border-[#eadfce] rounded-2xl px-4 py-3.5 mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">
                Showing{" "}
                <span className="text-[#bd775c] font-bold">
                  {recommendedRestaurants.length}
                </span>{" "}
                of {allRestaurants.length} Bhopal restaurants
              </p>
              <p className="text-xs text-[#7a6b5d]">
                {vacantCount} currently have vacant seats • Configured for {filters.guestCount}{" "}
                {filters.guestCount === 1 ? "guest" : "guests"}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="sort-by" className="text-xs font-semibold text-[#7a6b5d]">
                Sort by:
              </label>
              <select
                id="sort-by"
                value={filters.sortBy}
                onChange={(e) => updateFilter("sortBy", e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#fffaf5] border border-[#eadfce] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#bd775c]"
              >
                <option value="best_match">Best Match (Recommended)</option>
                <option value="rating_high">Rating: High to Low</option>
                <option value="price_low">Price: Low to High</option>
                <option value="most_vacant">Most Seats Vacant</option>
              </select>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-3 py-2 rounded-xl bg-white border border-[#eadfce] hover:border-[#873128] text-xs font-semibold text-[#873128] transition"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Empty State or Cards Grid */}
          {recommendedRestaurants.length === 0 ? (
            <div className="bg-[#f7efe6] border border-[#eadfce] rounded-3xl p-10 text-center shadow-sm">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#bd775c]/15 text-[#bd775c] flex items-center justify-center text-3xl">
                <MdOutlineCleaningServices />
              </div>
              <h3 className="text-2xl font-bold">No matching Bhopal restaurants found</h3>
              <p className="text-sm text-[#7a6b5d] mt-2 max-w-md mx-auto">
                Your current filter combination ({filters.foodType}, {filters.area}, up to ₹
                {filters.maxPrice} for {filters.guestCount} guests) returned zero matches.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#bd775c] hover:bg-[#a66248] text-white font-semibold shadow-md transition"
              >
                <FaRedo /> Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedRestaurants.map((restaurant) => {
                const vacancy = getVacancyBadge(restaurant);
                const topDish = restaurant.signatureDishes[0];

                return (
                  <article
                    key={restaurant.id}
                    className="bg-white border border-[#eadfce] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Banner */}
                      <div
                        className={`relative bg-gradient-to-r ${getHeaderGradient(
                          restaurant.ambience,
                        )} text-white p-5`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold backdrop-blur-sm">
                                <FaFire className="text-[#ffb347]" /> {restaurant.matchScore}% Match
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-black/25 text-[11px] font-medium">
                                {restaurant.ambience}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold leading-snug">{restaurant.name}</h3>
                            <p className="text-xs text-orange-100 mt-1 flex items-center gap-1.5">
                              <FaMapMarkerAlt className="shrink-0" />
                              <span>{restaurant.area} • {restaurant.address}</span>
                            </p>
                          </div>

                          <div className="shrink-0 bg-white text-[#2b1d15] rounded-xl px-2.5 py-1.5 text-center shadow">
                            <div className="flex items-center justify-center gap-1 font-bold text-sm text-[#bd775c]">
                              <FaStar className="text-[#e08e42]" /> {restaurant.rating}
                            </div>
                            <div className="text-[10px] text-[#7a6b5d]">
                              {restaurant.reviewCount} reviews
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 space-y-4">
                        {/* Recommendation Reason */}
                        <div className="bg-[#fffaf5] border border-[#eadfce] rounded-xl px-3 py-2 text-xs text-[#3b3129] font-medium">
                          <span className="font-bold text-[#bd775c]">Why recommended:</span>{" "}
                          {restaurant.recommendationReason}
                        </div>

                        {/* Dietary & Dish Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {restaurant.dietaryTags.map((tag) => (
                            <span
                              key={tag}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                                tag === "Non-Veg" || tag === "Kabab & Grill"
                                  ? "bg-rose-50 text-rose-800 border border-rose-200"
                                  : tag === "Veg" || tag === "Jain"
                                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                    : "bg-[#f7efe6] text-[#3b3129] border border-[#eadfce]"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Key Metrics Grid: Price, Group Capacity, Vacancy */}
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="bg-[#f7efe6]/70 rounded-2xl p-3 border border-[#eadfce]">
                            <div className="text-[#7a6b5d] font-medium flex items-center gap-1.5">
                              <FaUtensils className="text-[#bd775c]" /> Price
                            </div>
                            <div className="font-bold text-sm mt-1">
                              ₹{restaurant.priceForTwo} for two
                            </div>
                            <div className="text-[11px] text-[#7a6b5d]">
                              {restaurant.priceTier} tier
                            </div>
                          </div>

                          <div className="bg-[#f7efe6]/70 rounded-2xl p-3 border border-[#eadfce]">
                            <div className="text-[#7a6b5d] font-medium flex items-center gap-1.5">
                              <FaUsers className="text-[#bd775c]" /> Group Capacity
                            </div>
                            <div className="font-bold text-sm mt-1">
                              Up to {restaurant.maxGroupSize} people
                            </div>
                            <div className="text-[11px] text-[#7a6b5d]">
                              Max table: {restaurant.maxTableSize} guests
                            </div>
                          </div>
                        </div>

                        {/* Seat Vacancy Bar */}
                        <div
                          className={`rounded-2xl px-3.5 py-2.5 text-xs font-semibold flex items-center justify-between gap-2 ${vacancy.classes}`}
                        >
                          <span className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${vacancy.dot}`} />
                            <FaChair />
                            {vacancy.text}
                          </span>
                          <span className="text-[11px] opacity-80 shrink-0">
                            {restaurant.openHours.split("–")[1]?.trim()}
                          </span>
                        </div>

                        {/* Highlighted Signature Dish */}
                        {topDish && (
                          <div className="flex items-center justify-between text-xs border-t border-[#eadfce] pt-3">
                            <div>
                              <span className="text-[#7a6b5d]">Signature Dish: </span>
                              <span className="font-semibold text-[#2b1d15]">{topDish.name}</span>
                            </div>
                            <span className="font-bold text-[#bd775c] shrink-0">
                              ₹{topDish.price}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-5 pb-5 flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedRestaurant(restaurant)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#bd775c] hover:bg-[#a66248] text-white text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2"
                      >
                        <MdRestaurantMenu className="text-base" /> View Menu & Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDemoReserve(restaurant)}
                        className="py-2.5 px-4 rounded-xl bg-[#f7efe6] hover:bg-[#eadfce] text-[#2b1d15] border border-[#eadfce] text-xs sm:text-sm font-semibold transition"
                      >
                        Check Fit
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Restaurant Detail Modal */}
      {selectedRestaurant && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedRestaurant(null)}
        >
          <div
            className="bg-[#fffaf5] border border-[#eadfce] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className={`bg-gradient-to-r ${getHeaderGradient(
                selectedRestaurant.ambience,
              )} text-white p-6 relative`}
            >
              <button
                type="button"
                onClick={() => setSelectedRestaurant(null)}
                aria-label="Close restaurant details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
              >
                <FaTimes />
              </button>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="px-3 py-0.5 rounded-full bg-white/20 text-xs font-bold">
                  {selectedRestaurant.matchScore}% Match
                </span>
                <span className="px-3 py-0.5 rounded-full bg-black/25 text-xs font-semibold">
                  {selectedRestaurant.ambience}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white text-[#2b1d15] text-xs font-bold flex items-center gap-1">
                  <FaStar className="text-[#e08e42]" /> {selectedRestaurant.rating} (
                  {selectedRestaurant.reviewCount})
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">{selectedRestaurant.name}</h2>
              <p className="text-xs sm:text-sm text-orange-100 mt-1 flex items-center gap-1.5">
                <FaMapMarkerAlt /> {selectedRestaurant.address}
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {/* Key Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-[#f7efe6] p-3.5 rounded-2xl border border-[#eadfce]">
                  <div className="text-[#7a6b5d] font-medium">Average Cost</div>
                  <div className="text-base font-bold mt-0.5">
                    ₹{selectedRestaurant.priceForTwo} for two
                  </div>
                  <div className="text-[11px] text-[#7a6b5d]">
                    {selectedRestaurant.priceTier}
                  </div>
                </div>
                <div className="bg-[#f7efe6] p-3.5 rounded-2xl border border-[#eadfce]">
                  <div className="text-[#7a6b5d] font-medium">Group Seating</div>
                  <div className="text-base font-bold mt-0.5">
                    Up to {selectedRestaurant.maxGroupSize} guests
                  </div>
                  <div className="text-[11px] text-[#7a6b5d]">
                    Max single table: {selectedRestaurant.maxTableSize}
                  </div>
                </div>
                <div className="bg-[#f7efe6] p-3.5 rounded-2xl border border-[#eadfce]">
                  <div className="text-[#7a6b5d] font-medium flex items-center gap-1">
                    <FaClock /> Timings
                  </div>
                  <div className="text-sm font-bold mt-1">{selectedRestaurant.openHours}</div>
                  <div className="text-[11px] text-[#7a6b5d]">
                    {getVacancyBadge(selectedRestaurant).shortText}
                  </div>
                </div>
              </div>

              {/* Vacancy Banner */}
              <div
                className={`rounded-2xl px-4 py-3 text-xs font-semibold flex items-center gap-2 ${
                  getVacancyBadge(selectedRestaurant).classes
                }`}
              >
                <FaChair />
                <span>{getVacancyBadge(selectedRestaurant).text}</span>
              </div>

              {/* Highlights & Moods */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#7a6b5d] mb-2">
                  Venue Highlights & Mood Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedRestaurant.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-[#f7efe6] border border-[#eadfce] text-xs font-medium"
                    >
                      ✓ {item}
                    </span>
                  ))}
                  {selectedRestaurant.moodTags.map((mood) => (
                    <span
                      key={mood}
                      className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-900 text-xs font-medium"
                    >
                      #{mood}
                    </span>
                  ))}
                </div>
              </div>

              {/* Signature Dishes */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#7a6b5d] mb-2">
                  Signature Menu Preview
                </h3>
                <div className="divide-y divide-[#eadfce] bg-white border border-[#eadfce] rounded-2xl overflow-hidden">
                  {selectedRestaurant.signatureDishes.map((dish) => (
                    <div
                      key={dish.name}
                      className="px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-sm flex items-center gap-2">
                          <span>{dish.name}</span>
                          {dish.isBestseller && (
                            <span className="px-2 py-0.5 rounded-full bg-[#e08e42]/20 text-[#9a441e] text-[10px] font-bold">
                              Bestseller
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#7a6b5d]">{dish.type}</div>
                      </div>
                      <div className="font-bold text-sm text-[#bd775c]">₹{dish.price}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 pt-2 border-t border-[#eadfce]">
                <button
                  type="button"
                  onClick={() => setSelectedRestaurant(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#f7efe6] hover:bg-[#eadfce] text-sm font-semibold transition"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoReserve(selectedRestaurant)}
                  className="px-5 py-2.5 rounded-xl bg-[#bd775c] hover:bg-[#a66248] text-white text-sm font-semibold shadow transition"
                >
                  Check Availability for {filters.guestCount}{" "}
                  {filters.guestCount === 1 ? "Guest" : "Guests"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recommendations;
