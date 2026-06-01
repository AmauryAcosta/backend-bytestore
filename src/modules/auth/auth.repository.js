import { db } from "../../config/firebase.js";

const COLLECTION = "users";

export class AuthRepository {
  async findByUsuario(usuario) {
    const snapshot = await db
      .collection(COLLECTION)
      .where("usuario", "==", usuario)
      .limit(1)
      .get();

    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    const user = { id: doc.id, ...doc.data() };

    // Si el usuario no tiene permisos propios, los busca en su rol
    if (!Array.isArray(user.permissions) || user.permissions.length === 0) {
      user.permissions = await this.getPermissionsByRoleId(user.roleId);
      user.role = await this.getRoleName(user.roleId);
    }

    return user;
  }

  async findById(id) {
    const doc = await db.collection(COLLECTION).doc(id).get();

    if (!doc.exists) return null;

    const user = { id: doc.id, ...doc.data() };

    // Igual aquí para el endpoint /auth/me
    if (!Array.isArray(user.permissions) || user.permissions.length === 0) {
      user.permissions = await this.getPermissionsByRoleId(user.roleId);
      user.role = await this.getRoleName(user.roleId);
    }

    return user;
  }

  async getPermissionsByRoleId(roleId) {
    if (!roleId) return [];
    const doc = await db.collection("roles").doc(roleId).get();
    if (!doc.exists) return [];
    const data = doc.data();
    return Array.isArray(data.permissions) ? data.permissions : [];
  }

  async getRoleName(roleId) {
    if (!roleId) return null;
    const doc = await db.collection("roles").doc(roleId).get();
    if (!doc.exists) return null;
    return doc.data().nombre || null;
  }
}

export const authRepository = new AuthRepository();
