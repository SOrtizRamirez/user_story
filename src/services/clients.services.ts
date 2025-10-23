import { Client } from "../models/clients.models.js";

export class ClientService {
    static async getAll() {
        return Client.findAll();
    }

    static async getById(id: number) {
        return Client.findByPk(id);
    }

    static async create(data: any) {
        const existing = await Client.findOne({ where: { email: data.email } });
        if (existing) throw new Error("El cliente ya existe con ese correo");
        return Client.create(data);
    }

    static async update(id: number, data: any) {
        const client = await Client.findByPk(id);
        if (!client) throw new Error("Cliente no encontrado");
        await client.update(data);
        return client;
    }

    static async delete(id: number) {
        const client = await Client.findByPk(id);
        if (!client) throw new Error("Cliente no encontrado");
        await client.destroy();
        return { message: "Cliente eliminado correctamente" };
    }
}
