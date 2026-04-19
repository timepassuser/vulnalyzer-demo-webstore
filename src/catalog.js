const _ = require("lodash");

const products = [
  { id: "sku-1001", name: "Trail Camera", tag: "outdoor", price: 129.99 },
  { id: "sku-1002", name: "USB-C Dock", tag: "office", price: 89.99 },
  { id: "sku-1003", name: "Noise Canceling Headphones", tag: "clearance", price: 149.99 }
];

function findProducts(query) {
  const filters = {};

  if (query.tag) {
    filters.tag = query.tag;
  }

  if (query.maxPrice) {
    filters.price = Number(query.maxPrice);
  }

  return _.filter(products, (product) => {
    return Object.entries(filters).every(([key, expected]) => {
      if (key === "price") {
        return product.price <= expected;
      }

      return product[key] === expected;
    });
  });
}

function buildCustomerProfile(baseProfile, updates) {
  // Demo vulnerability: untrusted keys such as "__proto__" are merged directly.
  return _.merge({}, baseProfile, updates);
}

module.exports = {
  buildCustomerProfile,
  findProducts,
  products
};
