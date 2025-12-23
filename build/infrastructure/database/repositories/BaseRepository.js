"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const index_1 = require("../index");
class BaseRepository {
    constructor(modelName) {
        this.modelName = modelName;
        this.prisma = index_1.prismaService.prisma;
    }
    get model() {
        return this.prisma[this.modelName];
    }
    async create(data) {
        try {
            const result = await this.model.create({
                data: Object.assign(Object.assign({}, data), { createdAt: new Date(), updatedAt: new Date() }),
            });
            return result;
        }
        catch (error) {
            this.handleError("create", error);
        }
    }
    async update(id, data) {
        try {
            const result = await this.model.update({
                where: { id },
                data: Object.assign(Object.assign({}, data), { updatedAt: new Date() }),
            });
            return result;
        }
        catch (error) {
            this.handleError("update", error);
        }
    }
    async delete(id) {
        try {
            const result = await this.model.delete({
                where: { id },
            });
            return result;
        }
        catch (error) {
            this.handleError("delete", error);
        }
    }
    async findById(id) {
        try {
            const result = await this.model.findUnique({
                where: { id },
            });
            return result;
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findOne(where) {
        try {
            const result = await this.model.findFirst({
                where: where,
            });
            return result;
        }
        catch (error) {
            this.handleError("findOne", error);
        }
    }
    async findMany(where) {
        try {
            const results = await this.model.findMany({
                where: where,
            });
            return results;
        }
        catch (error) {
            this.handleError("findMany", error);
        }
    }
    async findAll(params) {
        try {
            const { page = 1, limit = 10, orderBy, search, searchFields = [], filters = {}, select, include, } = params || {};
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            let whereClause = Object.assign({}, filters);
            if (search && searchFields.length > 0) {
                whereClause.OR = searchFields.map((field) => ({
                    [field]: { contains: search, mode: "insensitive" },
                }));
            }
            const orderByClause = this.prepareOrderByClause(orderBy);
            const selectClause = this.prepareSelectClause(select);
            const includeClause = include || {};
            const [total, items] = await Promise.all([
                this.model.count({ where: whereClause }),
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderByClause,
                    select: selectClause,
                    include: includeClause,
                }),
            ]);
            const totalPages = Math.ceil(total / Number(limit));
            return {
                items: items,
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages,
                hasNextPage: Number(page) < totalPages,
                hasPreviousPage: Number(page) > 1,
            };
        }
        catch (error) {
            this.handleError("findAll", error);
        }
    }
    async exists(where) {
        try {
            const count = await this.model.count({
                where: where,
            });
            return count > 0;
        }
        catch (error) {
            this.handleError("exists", error);
        }
    }
    async count(where) {
        try {
            return await this.model.count({
                where: where,
            });
        }
        catch (error) {
            this.handleError("count", error);
        }
    }
    prepareOrderByClause(orderBy) {
        if (!orderBy)
            return { createdAt: "desc" };
        return Object.entries(orderBy).reduce((acc, [key, value]) => (Object.assign(Object.assign({}, acc), { [key]: value })), {});
    }
    prepareSelectClause(select) {
        if (!select)
            return undefined;
        return select.reduce((acc, field) => (Object.assign(Object.assign({}, acc), { [field]: true })), {});
    }
    handleError(operation, error) {
        if ((error === null || error === void 0 ? void 0 : error.code) === "P2002") {
            throw new ApplicationError_1.ApplicationError(`Unique constraint violated for `, 409, error);
        }
        if ((error === null || error === void 0 ? void 0 : error.code) === "P2025") {
            throw new ApplicationError_1.ApplicationError(` not found`, 404, error);
        }
        throw new ApplicationError_1.ApplicationError(`Failed to ${operation} `, 500, error);
    }
}
exports.BaseRepository = BaseRepository;
//# sourceMappingURL=BaseRepository.js.map