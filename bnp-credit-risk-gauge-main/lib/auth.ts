import { db } from "./sqlite-db"

export interface User {
  id: string
  fullName: string
  username: string
  password: string
  role: string
  createdAt: string
}

export function findUserByCredentials(username: string, password: string): User | undefined {
  return db.findUserByCredentials(username, password)
}

export function findUserByUsername(username: string): User | undefined {
  return db.findUserByUsername(username)
}

export function createUser(userData: Omit<User, "id" | "createdAt">): User {
  return db.createUser(userData)
}
