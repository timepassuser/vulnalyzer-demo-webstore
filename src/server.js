const axios = require("axios");
const express = require("express");
const _ = require("lodash");
const { buildCustomerProfile, findProducts } = require("./catalog");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    service: "vulnalyzer-demo-webstore",
    purpose: "intentionally vulnerable dependency and code demo"
  });
});

app.get("/products", (req, res) => {
  res.json({
    products: findProducts(req.query)
  });
});

app.get("/deal-preview", (req, res) => {
  const template = req.query.template || "Deal: <%= name %> is <%= discount %>% off today.";

  // Demo vulnerability: user-controlled lodash templates can execute template expressions.
  const render = _.template(template);

  res.type("text/plain").send(render({
    name: req.query.name || "Mystery Box",
    discount: req.query.discount || "10"
  }));
});

app.post("/profile", (req, res) => {
  const profile = buildCustomerProfile(
    { role: "shopper", preferences: { currency: "USD" } },
    req.body || {}
  );

  res.json({ profile });
});

app.get("/vendor-proxy", async (req, res, next) => {
  try {
    const url = req.query.url;

    if (!url) {
      res.status(400).json({ error: "Missing url query parameter" });
      return;
    }

    // Demo vulnerability: user-controlled URL is fetched server-side with axios.
    const response = await axios.get(url, {
      timeout: 3000,
      maxRedirects: 5
    });

    res.status(response.status).send(response.data);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  res.status(500).json({
    error: error.message
  });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`vulnalyzer-demo-webstore listening on ${port}`);
  });
}

module.exports = app;
