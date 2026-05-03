const Page = require('../models/Page');
const asyncHandler = require('../middleware/asyncHandler');

// Get all pages
const getPages = asyncHandler(async (req, res) => {
  const pages = await Page.find();
  res.json(pages);
});

// Get single page by slug
const getPageBySlug = asyncHandler(async (req, res) => {
  const page = await Page.findOne({ slug: req.params.slug });
  if (page) {
    res.json(page);
  } else {
    res.status(404).json({ message: 'Page not found' });
  }
});

// Create page
const createPage = asyncHandler(async (req, res) => {
  const { title, slug, content, isVisible } = req.body;
  const pageExists = await Page.findOne({ slug });
  if (pageExists) {
    res.status(400).json({ message: 'Page with this slug already exists' });
    return;
  }
  const page = await Page.create({ title, slug, content, isVisible });
  res.status(201).json(page);
});

// Update page
const updatePage = asyncHandler(async (req, res) => {
  const { title, slug, content, isVisible } = req.body;
  const page = await Page.findById(req.params.id);
  if (page) {
    page.title = title || page.title;
    page.slug = slug || page.slug;
    page.content = content || page.content;
    page.isVisible = isVisible !== undefined ? isVisible : page.isVisible;
    const updatedPage = await page.save();
    res.json(updatedPage);
  } else {
    res.status(404).json({ message: 'Page not found' });
  }
});

// Delete page
const deletePage = asyncHandler(async (req, res) => {
  const page = await Page.findById(req.params.id);
  if (page) {
    await page.deleteOne();
    res.json({ message: 'Page removed' });
  } else {
    res.status(404).json({ message: 'Page not found' });
  }
});

module.exports = {
  getPages,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
};
