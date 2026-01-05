import { Injectable } from '@angular/core';
import { Thought } from '../models/thought.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly USER_NAME_KEY = 'userName';
  private readonly THOUGHTS_KEY = 'thoughts';

  constructor() { }

  // User name methods
  getUserName(): string | null {
    return localStorage.getItem(this.USER_NAME_KEY);
  }

  setUserName(name: string): void {
    localStorage.setItem(this.USER_NAME_KEY, name);
  }

  removeUserName(): void {
    localStorage.removeItem(this.USER_NAME_KEY);
  }

  // Thoughts methods
  getThoughts(): Thought[] {
    const thoughtsJson = localStorage.getItem(this.THOUGHTS_KEY);
    return thoughtsJson ? JSON.parse(thoughtsJson) : [];
  }

  saveThoughts(thoughts: Thought[]): void {
    localStorage.setItem(this.THOUGHTS_KEY, JSON.stringify(thoughts));
  }

  addThought(thought: Thought): void {
    const thoughts = this.getThoughts();
    thoughts.unshift(thought); // Add to beginning (most recent first)
    this.saveThoughts(thoughts);
  }

  updateThought(updatedThought: Thought): void {
    const thoughts = this.getThoughts();
    const index = thoughts.findIndex(t => t.id === updatedThought.id);
    if (index !== -1) {
      thoughts[index] = updatedThought;
      this.saveThoughts(thoughts);
    }
  }

  deleteThought(id: string): void {
    const thoughts = this.getThoughts();
    const filtered = thoughts.filter(t => t.id !== id);
    this.saveThoughts(filtered);
  }

  toggleFavorite(id: string): void {
    const thoughts = this.getThoughts();
    const thought = thoughts.find(t => t.id === id);
    if (thought) {
      thought.isFavorite = !thought.isFavorite;
      this.saveThoughts(thoughts);
    }
  }

  clearAllData(): void {
    localStorage.removeItem(this.USER_NAME_KEY);
    localStorage.removeItem(this.THOUGHTS_KEY);
  }
}
