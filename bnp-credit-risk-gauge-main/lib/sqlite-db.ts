interface User {
  id: string
  fullName: string
  username: string
  password: string
  role: string
  createdAt: string
}

// In-memory SQLite-like storage (for demo purposes)
// In production, this would use actual SQLite with better-sqlite3 or similar
class SQLiteDB {
  private users: User[] = [
    {
      id: "admin",
      fullName: "Administrator",
      username: "Admin",
      password: "admin",
      role: "Admin",
      createdAt: new Date().toISOString(),
    },
  ]

  private applications: any[] = []

  // User operations
  findUserByCredentials(username: string, password: string): User | undefined {
    return this.users.find((u) => u.username === username && u.password === password)
  }

  findUserByUsername(username: string): User | undefined {
    return this.users.find((u) => u.username.toLowerCase() === username.toLowerCase())
  }

  createUser(userData: Omit<User, "id" | "createdAt">): User {
    const newUser: User = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
    }
    this.users.push(newUser)
    return newUser
  }

  // Application operations
  addApplication(application: any): any {
    const newApp = {
      id: Date.now().toString(),
      ...application,
      submittedAt: new Date().toISOString(),
      status: "pending",
    }
    this.applications.push(newApp)
    return newApp
  }

  getApplications(): any[] {
    return this.applications
  }

  updateApplicationStatus(id: string, status: string): boolean {
    const appIndex = this.applications.findIndex((app) => app.id === id)
    if (appIndex !== -1) {
      this.applications[appIndex].status = status
      return true
    }
    return false
  }

  // Credit risk dataset operations
  addToDataset(entity: any): void {
    // This would merge with the existing dataset
    // For now, we'll just store it in applications
    this.addApplication(entity)
  }
}

// Singleton instance
export const db = new SQLiteDB()
