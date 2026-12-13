export default class CrudController {
    constructor(model, options = {}) {
        this.model = model;
        this.defaultOrder = options.order ?? [["id", "ASC"]];
        this.include = options.include ?? [];
        this.searchFields = options.searchFields ?? [];

        this.filterFields = options.filterFields ?? {};
        this.customFilters = options.customFilters ?? {};

        this.list = this.list.bind(this);
        this.get = this.get.bind(this);
        this.create = this.create.bind(this);
        this.update = this.update.bind(this);
        this.delete = this.delete.bind(this);
    }

    async list(req, res, next) {
        try {
            const page = Math.max(Number(req.query.page) || 1, 1);
            const limit = Math.min(Number(req.query.limit) || 20, 100);
            const offset = (page - 1) * limit;
            const { Op } = await import("sequelize");

            const where = {};

            if (req.query.search && this.searchFields.length) {
                where[Op.or] = this.searchFields.map(field => ({
                    [field]: { [Op.iLike]: `%${req.query.search}%` }
                }));
            }

            const filters = {};
            for (const key of Object.keys(req.query)) {
                const match = key.match(/^filters\[(.+)\]$/);
                if (match) {
                    const value = req.query[key];
                    if (value === 'true') filters[match[1]] = true;
                    else if (value === 'false') filters[match[1]] = false;
                    else if (!isNaN(value) && value !== '') filters[match[1]] = Number(value);
                    else filters[match[1]] = value;
                }
            }

            for (const [field, operator] of Object.entries(this.filterFields)) {
                if (filters[field] !== undefined && filters[field] !== null && filters[field] !== '') {
                    where[field] = { [Op[operator]]: filters[field] };
                }
            }

            for (const [name, handler] of Object.entries(this.customFilters)) {
                await handler(where, filters, Op);
            }

            const { rows, count } = await this.model.findAndCountAll({
                where,
                include: this.include,
                order: this.defaultOrder,
                limit,
                offset,
                distinct: true,
            });

            res.json({
                success: true,
                data: rows,
                pagination: { page, limit, total: count, pages: Math.ceil(count / limit) }
            });

        } catch (e) {
            next(e);
        }
    }

    async get(req, res, next) {
        try {

            const item = await this.model.findByPk(req.params.id, {
                include: this.include
            });

            if (!item) {
                return res.status(404).json({
                    success: false,
                    message: "Not found"
                });
            }

            res.json({
                success: true,
                data: item
            });

        } catch (e) {
            next(e);
        }
    }

    async create(req, res, next) {
        try {

            const item = await this.model.create(req.validated);

            res.status(201).json({
                success: true,
                data: item
            });

        } catch (e) {
            next(e);
        }
    }

    async update(req, res, next) {
        try {

            const item = await this.model.findByPk(req.params.id);

            if (!item) {
                return res.status(404).json({
                    success: false,
                    message: "Not found"
                });
            }

            await item.update(req.validated);

            res.json({
                success: true,
                data: item
            });

        } catch (e) {
            next(e);
        }
    }

    async delete(req, res, next) {
        try {

            const item = await this.model.findByPk(req.params.id);

            if (!item) {
                return res.status(404).json({
                    success: false,
                    message: "Not found"
                });
            }

            await item.destroy();

            res.json({
                success: true
            });

        } catch (e) {
            next(e);
        }
    }
}