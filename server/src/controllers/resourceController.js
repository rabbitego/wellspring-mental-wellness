import mongoose from 'mongoose';
import Resource from '../models/Resource.js';
import { SEED_RESOURCES } from '../seed/seedData.js';

export async function getResources(req, res, next) {
  try {
    const { category, search, featured } = req.query;

    // If DB isn't connected yet, gracefully serve curated static seed data
    if (mongoose.connection.readyState !== 1) {
      let items = [...SEED_RESOURCES];
      if (category && category !== 'all') {
        items = items.filter((r) => r.category === category);
      }
      if (featured === 'true') {
        items = items.filter((r) => r.isFeatured);
      }
      if (search?.trim()) {
        const q = search.trim().toLowerCase();
        items = items.filter(
          (r) =>
            r.title.toLowerCase().includes(q) ||
            r.summary.toLowerCase().includes(q) ||
            r.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return res.status(200).json({ success: true, count: items.length, resources: items });
    }

    const filter = {};
    if (category && category !== 'all') {
      filter.category = category;
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (search?.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { summary: regex }, { tags: regex }];
    }

    const resources = await Resource.find(filter)
      .sort({ isFeatured: -1, createdAt: 1 })
      .lean();

    res.status(200).json({ success: true, count: resources.length, resources });
  } catch (err) {
    next(err);
  }
}

export async function getResourceBySlugOrId(req, res, next) {
  try {
    const key = req.params.slugOrId;
    let resource = null;

    if (mongoose.isValidObjectId(key)) {
      resource = await Resource.findById(key).lean();
    }
    if (!resource) {
      resource = await Resource.findOne({ slug: key.toLowerCase() }).lean();
    }

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    res.status(200).json({ success: true, resource });
  } catch (err) {
    next(err);
  }
}
