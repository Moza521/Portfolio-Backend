exports.createOne = (Model) =>
    async (req, res) => {
        const document = await Model.create(req.body);
        res.status(201).json({ data: document });
    }

exports.updateOne = (Model) =>
    async (req, res) => {
        const document = await Model.updateOne({ _id: req.params.id }, req.body, { new: true });
        res.status(201).json({ data: document });
    }

exports.deleteOne = (Model) =>
    async (req, res) => {
        const document = await Model.deleteOne({ _id: req.params.id });
        res.status(201).json({ data: document });
    }

exports.getAll = (Model) =>
    async (req, res) => {
        const document = await Model.find();
        res.status(201).json({ data: document });
    }

exports.getOne = (Model) =>
    async (req, res) => {
        const document = await Model.findById(req.params.id);
        res.status(201).json({ data: document });
    }

exports.getAll = (Model) =>
    async (req, res) => {
        const document = await Model.find();
        res.status(201).json({ data: document });
    }

exports.getOne = (Model) =>
    async (req, res) => {
        const document = await Model.findById(req.params.id);
        res.status(201).json({ data: document });
    }

