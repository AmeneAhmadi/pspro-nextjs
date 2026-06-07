//find category path from base to current node
export const findCategoryPathBySlug = (categories, slug, currentPath = []) => {
  for (const category of categories) {
    const newPath = [...currentPath, category];
    if (category.slug === slug) {
      return newPath;
    }
    if (category.children && category.children.length > 0) {
      const foundPath = findCategoryPathBySlug(
        category.children,
        slug,
        newPath
      );
      if (foundPath) {
        return foundPath;
      }
    }
  }
  return null;
};

//export all leaves' slugs for a category
export const getAllLeafSlugs = (category) => {
  let slugs = [];
  if (!category.children || category.children.length === 0) {
    slugs.push(category.slug);
  } else {
    for (const child of category.children) {
      slugs = slugs.concat(getAllLeafSlugs(child));
    }
  }
  return slugs;
};

//helping array for display categories in select options
export const getFlattenedCategories = (categories, depth = 0) => {
  let result = [];

  // بررسی اینکه آیا ورودی واقعاً یک آرایه است
  if (!Array.isArray(categories)) return result;

  categories.forEach((cat) => {
    result.push({ ...cat, depth });
    // بررسی اینکه آیا children هم وجود دارد و آرایه است
    if (cat.children && Array.isArray(cat.children)) {
      result = result.concat(getFlattenedCategories(cat.children, depth + 1));
    }
  });
  console.log(result.length);
  return result;
};


//find a category and export all slugs of itself and its children
export const getCategoryAndChildrenSlugs = (menuItems, targetSlug) => {
  let slugs = [];

  //find category
  const findNode = (items) => {
    for (let item of items) {
      if (item.slug === targetSlug) return item;
      if (item.children) {
        let found = findNode(item.children);
        if (found) return found;
      }
    }
    return null;
  };

  const node = findNode(menuItems);
  if (!node) return [];

  //export all slugs
  const extractSlugs = (item) => {
    slugs.push(item.slug);
    if (item.children) item.children.forEach(extractSlugs);
  };

  extractSlugs(node);
  return slugs;
};
