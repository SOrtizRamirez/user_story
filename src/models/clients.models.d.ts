import { Model } from "sequelize";
import type { ClientAttributes } from "../interfaces/clients.interface.js";
export declare class Client extends Model<ClientAttributes> implements ClientAttributes {
    id: number;
    full_name: string;
    email?: string;
    phone?: string;
    address?: string;
    user_id?: number;
    readonly created_at: Date;
}
//# sourceMappingURL=clients.models.d.ts.map