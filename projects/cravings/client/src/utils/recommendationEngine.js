const buildSearchCorpus = (restaurant) => {
  const dishNames = restaurant.signatureDishes.map((d) => `${d.name} ${d.type}`).join(" ");
  return [
    restaurant.name,
    restaurant.area,
    restaurant.address,
    restaurant.ambience,
    restaurant.priceTier,
    restaurant.dietaryTags.join(" "),
    restaurant.cuisines.join(" "),
    restaurant.moodTags.join(" "),
    restaurant.highlights.join(" "),
    dishNames,
    restaurant.vacancyStatus === "vacant" ? "vacant available open seats" : "waitlist full",
  ]
    .join(" ")
    .toLowerCase();
};

const scoreRestaurant = (restaurant, tokens, filters) => {
  let score = 58;
  const reasons = [];

  if (tokens.length > 0) {
    const dishText = restaurant.signatureDishes.map((d) => d.name.toLowerCase()).join(" ");
    const tagText = [...restaurant.dietaryTags, ...restaurant.cuisines, ...restaurant.moodTags]
      .join(" ")
      .toLowerCase();
    const matchedTokens = [];

    tokens.forEach((tok) => {
      if (dishText.includes(tok) || tagText.includes(tok)) {
        score += 12;
        matchedTokens.push(tok);
      } else {
        score += 6;
        matchedTokens.push(tok);
      }
    });

    if (matchedTokens.length > 0) {
      reasons.push(`Matches "${matchedTokens.slice(0, 2).join(" ")}"`);
    }
  }

  // Rating & quality weight
  score += Math.round((restaurant.rating - 4.0) * 14);
  if (restaurant.isRecommended) score += 5;
  if (restaurant.isTopRated) score += 4;

  // Vacancy boost
  if (restaurant.vacancyStatus === "vacant") {
    score += 10;
    reasons.push(`${restaurant.openSeats} seats vacant`);
  } else if (restaurant.vacancyStatus === "waitlist") {
    score += 2;
    reasons.push(`~${restaurant.waitTimeMins} min wait`);
  } else {
    score -= 6;
  }

  // Group capacity fit
  if (filters.guestCount > 1) {
    if (restaurant.maxTableSize >= filters.guestCount) {
      score += 6;
      reasons.push(`Single table fits ${filters.guestCount}`);
    } else if (restaurant.maxGroupSize >= filters.guestCount) {
      score += 3;
      reasons.push(`Group seating for ${filters.guestCount}`);
    }
  }

  if (filters.ambience !== "All") {
    reasons.push(restaurant.ambience);
  } else if (reasons.length < 2) {
    reasons.push(`${restaurant.rating}★ in ${restaurant.area}`);
  }

  const clampedScore = Math.max(45, Math.min(99, score));
  return {
    matchScore: clampedScore,
    recommendationReason: reasons.slice(0, 3).join(" • "),
  };
};

export const getRecommendedRestaurants = (restaurants, filters) => {
  const tokens = filters.query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = restaurants.filter((restaurant) => {
    // 1. Free-text query matching (all tokens must appear in restaurant corpus)
    if (tokens.length > 0) {
      const corpus = buildSearchCorpus(restaurant);
      const matchesAllTokens = tokens.every((tok) => corpus.includes(tok));
      if (!matchesAllTokens) return false;
    }

    // 2. Food / Dietary & Dish Type
    if (filters.foodType !== "All") {
      const hasDietaryMatch = restaurant.dietaryTags.some(
        (tag) => tag.toLowerCase() === filters.foodType.toLowerCase(),
      );
      if (!hasDietaryMatch) return false;
    }

    // 3. Price Range tier & maxPrice slider
    if (filters.priceTier !== "All" && restaurant.priceTier !== filters.priceTier) {
      return false;
    }
    if (restaurant.priceForTwo > filters.maxPrice) {
      return false;
    }

    // 4. Ambience Category
    if (filters.ambience !== "All" && restaurant.ambience !== filters.ambience) {
      return false;
    }

    // 5. Group Size & Guest Count
    if (
      filters.groupCategory !== "All" &&
      !restaurant.groupCategories.includes(filters.groupCategory)
    ) {
      return false;
    }
    if (restaurant.maxGroupSize < filters.guestCount) {
      return false;
    }

    // 6. Seat Vacancy Status
    if (filters.vacancyFilter === "vacant" && restaurant.vacancyStatus !== "vacant") {
      return false;
    }
    if (
      filters.vacancyFilter === "waitlist_full" &&
      restaurant.vacancyStatus === "vacant"
    ) {
      return false;
    }

    // 7. Bhopal Area
    if (filters.area !== "All" && restaurant.area !== filters.area) {
      return false;
    }

    return true;
  });

  const enriched = filtered.map((restaurant) => {
    const { matchScore, recommendationReason } = scoreRestaurant(
      restaurant,
      tokens,
      filters,
    );
    return {
      ...restaurant,
      matchScore,
      recommendationReason,
    };
  });

  // Sort results
  enriched.sort((a, b) => {
    switch (filters.sortBy) {
      case "price_low":
        return a.priceForTwo - b.priceForTwo || b.rating - a.rating;
      case "rating_high":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "most_vacant":
        return b.openSeats - a.openSeats || a.waitTimeMins - b.waitTimeMins;
      case "best_match":
      default:
        return b.matchScore - a.matchScore || b.rating - a.rating;
    }
  });

  return enriched;
};
