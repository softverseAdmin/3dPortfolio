'use client'

export interface CharacterMessage {
  id: string
  text: string
  category: 'greeting' | 'work' | 'personality' | 'mystery' | 'humor' | 'tech'
}

export const characterMessages: CharacterMessage[] = [
  // Greeting messages
  { id: 'greeting1', text: "Hey there! Welcome to my digital workspace! 👋", category: 'greeting' },
  { id: 'greeting2', text: "Oh, you found me! I'm just here coding away... ⌨️", category: 'greeting' },
  { id: 'greeting3', text: "Hello, fellow human! Don't mind the messy desk...", category: 'greeting' },

  // Work-related messages
  { id: 'work1', text: "Currently debugging life, one line at a time! 🐛", category: 'work' },
  { id: 'work2', text: "This project? Only 99 bugs left to fix! 😅", category: 'work' },
  { id: 'work3', text: "Coffee levels critically low... send help! ☕", category: 'work' },
  { id: 'work4', text: "Just pushed to production... *nervous sweating*", category: 'work' },
  { id: 'work5', text: "It works on my machine! 🤷‍♂️", category: 'work' },

  // Personality messages
  { id: 'personality1', text: "I speak fluent JavaScript and broken English! 🗣️", category: 'personality' },
  { id: 'personality2', text: "Professional procrastinator and amateur genius!", category: 'personality' },
  { id: 'personality3', text: "I turn caffeine into code. It's basically alchemy! ⚗️", category: 'personality' },
  { id: 'personality4', text: "My superpower? Making computers do exactly what I don't want!", category: 'personality' },

  // Mysterious messages
  { id: 'mystery1', text: "The code knows things... dark things... 👁️", category: 'mystery' },
  { id: 'mystery2', text: "Sometimes I hear the servers whispering...", category: 'mystery' },
  { id: 'mystery3', text: "The rubber duck told me secrets I can't repeat! 🦆", category: 'mystery' },
  { id: 'mystery4', text: "Stack Overflow has all the answers... but at what cost?", category: 'mystery' },

  // Humor messages
  { id: 'humor1', text: "Why do programmers prefer dark mode? Light attracts bugs! 🌙", category: 'humor' },
  { id: 'humor2', text: "I'm not procrastinating, I'm researching! 📚", category: 'humor' },
  { id: 'humor3', text: "Error 404: Social life not found! 😭", category: 'humor' },
  { id: 'humor4', text: "I code, therefore I am... confused most of the time!", category: 'humor' },
  { id: 'humor5', text: "My code is like modern art - nobody understands it! 🎨", category: 'humor' },

  // Tech messages
  { id: 'tech1', text: "React hooks got me hooked! Get it? Hooked? 🎣", category: 'tech' },
  { id: 'tech2', text: "Three.js makes everything look cooler in 3D! ✨", category: 'tech' },
  { id: 'tech3', text: "TypeScript keeps me honest... most of the time! 📝", category: 'tech' },
  { id: 'tech4', text: "Next.js is the future... and the present... and pretty cool!", category: 'tech' },
  { id: 'tech5', text: "CSS Grid? More like CSS Magic! 🪄", category: 'tech' },
]

export class MessageManager {
  private usedMessages: Set<string> = new Set()
  private consecutiveCategory = 0
  private lastCategory: string | null = null

  getRandomMessage(): CharacterMessage {
    // Reset if we've used most messages
    if (this.usedMessages.size >= characterMessages.length - 5) {
      this.usedMessages.clear()
      this.consecutiveCategory = 0
      this.lastCategory = null
    }

    // Avoid too many consecutive messages from the same category
    let availableMessages = characterMessages.filter(msg => 
      !this.usedMessages.has(msg.id) &&
      (this.consecutiveCategory < 2 || msg.category !== this.lastCategory)
    )

    // If no messages available (unlikely), reset and try again
    if (availableMessages.length === 0) {
      this.usedMessages.clear()
      this.consecutiveCategory = 0
      this.lastCategory = null
      availableMessages = characterMessages
    }

    // Get random message
    const message = availableMessages[Math.floor(Math.random() * availableMessages.length)]
    
    // Update tracking
    this.usedMessages.add(message.id)
    
    if (message.category === this.lastCategory) {
      this.consecutiveCategory++
    } else {
      this.consecutiveCategory = 1
      this.lastCategory = message.category
    }

    return message
  }

  // Get a message from a specific category
  getCategoryMessage(category: CharacterMessage['category']): CharacterMessage {
    const categoryMessages = characterMessages.filter(msg => 
      msg.category === category && !this.usedMessages.has(msg.id)
    )
    
    if (categoryMessages.length === 0) {
      // Fallback to any message from that category
      const fallback = characterMessages.filter(msg => msg.category === category)
      return fallback[Math.floor(Math.random() * fallback.length)]
    }

    const message = categoryMessages[Math.floor(Math.random() * categoryMessages.length)]
    this.usedMessages.add(message.id)
    this.lastCategory = category
    this.consecutiveCategory = 1
    
    return message
  }

  // Get greeting message for first interaction
  getGreetingMessage(): CharacterMessage {
    return this.getCategoryMessage('greeting')
  }

  reset(): void {
    this.usedMessages.clear()
    this.consecutiveCategory = 0
    this.lastCategory = null
  }
}