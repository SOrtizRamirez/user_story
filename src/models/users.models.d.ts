import { Model, type Optional } from "sequelize";
import type { UserAttributes } from "../interfaces/users.interface.js";
export type UserCreationAttributes = Optional<UserAttributes, "id">;
export declare class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
}
//# sourceMappingURL=users.models.d.ts.map