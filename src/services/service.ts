import type { Recipe, Ingredient } from '@/types/recipe'
import type { ShoppingList } from '@/types/shopping-list'
import type { StockItem } from '@/types/stock-item'

export const API_BASE_URL =
  window.PLUM_CONFIG?.VITE_API_URL ||
  import.meta.env.VITE_API_URL ||
  'http://127.0.0.1:8000'

console.info('[RecipeService] API_BASE_URL:', API_BASE_URL, {
  runtimeConfig: window.PLUM_CONFIG,
  viteEnv: import.meta.env.VITE_API_URL,
})

export function getRecipeImageUrl(image?: string | null): string {
  if (!image) {
    return ''
  }

  return image.startsWith('/images/') ? `${API_BASE_URL}${image}` : image
}

export interface Menu {
  id: number
  name: string
  recipes: Recipe[]
}

export class RecipeService {
  static async getStockItems(): Promise<StockItem[]> {
    const response = await fetch(`${API_BASE_URL}/stock-item/`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  }

  static async createStockItem(name: string): Promise<StockItem | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/stock-item/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to create stock item:', error)
      return null
    }
  }

  static async deleteStockItem(stockItemId: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/stock-item/${stockItemId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to delete stock item:', error)
      return false
    }
  }

  static async getAllIngredients(): Promise<Ingredient[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/ingredient/`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to fetch ingredients:', error)
      return []
    }
  }

  static async createIngredient(name: string): Promise<Ingredient | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/ingredient/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to create ingredient:', error)
      return null
    }
  }

  static async deleteIngredient(ingredientId: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/ingredient/${ingredientId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to delete ingredient:', error)
      return false
    }
  }

  static async getRecipes(): Promise<Recipe[]> {
    const response = await fetch(`${API_BASE_URL}/recipe/overview`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  }

  static async getShoppingList(): Promise<ShoppingList> {
    const response = await fetch(`${API_BASE_URL}/shopping-list/`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  }

  static async getRecipe(id: number): Promise<Recipe | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/recipe/${id}`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to fetch recipe from API:', error)
      return null
    }
  }

  static async updateRecipe(
    id: number,
    recipe: Omit<Recipe, 'id'>,
    imageFile?: File
  ): Promise<Recipe | null> {
    try {
      const formData = new FormData()
      formData.append('name', recipe.name)
      formData.append('ingredients', recipe.ingredients || '')
      formData.append('instructions', recipe.instructions || '')
      if (recipe.shopping_list) {
        formData.append('shopping_list', JSON.stringify(recipe.shopping_list))
      }
      if (imageFile) {
        formData.append('image', imageFile)
      }

      const response = await fetch(`${API_BASE_URL}/recipe/${id}`, {
        method: 'PUT',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to update recipe:', error)
      return null
    }
  }

  static async deleteRecipe(id: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/recipe/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to delete recipe:', error)
      return false
    }
  }

  static async createRecipe(
    recipe: Omit<Recipe, 'id'>,
    imageFile?: File
  ): Promise<Recipe | null> {
    try {
      const formData = new FormData()
      formData.append('name', recipe.name)
      formData.append('ingredients', recipe.ingredients || '')
      formData.append('instructions', recipe.instructions || '')
      if (recipe.shopping_list) {
        formData.append('shopping_list', JSON.stringify(recipe.shopping_list))
      }
      if (imageFile) {
        formData.append('image', imageFile)
      }

      const response = await fetch(`${API_BASE_URL}/recipe/`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Failed to create recipe:', error)
      return null
    }
  }

  static async getCurrentMenu(): Promise<Menu> {
    const response = await fetch(`${API_BASE_URL}/menu/current`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    if (data && typeof data === 'object' && Array.isArray(data.recipes)) {
      return data as Menu
    }

    if (Array.isArray(data)) {
      return { id: 0, name: 'Menu', recipes: data }
    }

    console.warn('Unexpected current menu response shape', data)
    return { id: 0, name: 'Menu', recipes: [] }
  }

  static async getMenus(): Promise<Menu[]> {
    const response = await fetch(`${API_BASE_URL}/menu/`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    if (Array.isArray(data)) {
      return data as Menu[]
    }

    console.warn('Unexpected menus response shape', data)
    return []
  }

  static async updateMenuRecipes(menuId: number, recipeIds: number[]): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/menu/${menuId}/recipes`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ recipe_ids: recipeIds }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return true
    } catch (error) {
      console.error('Failed to update menu recipes:', error)
      return false
    }
  }

  static async addToMenu(menuId: number, recipeId: number, currentRecipeIds: number[]): Promise<boolean> {
    try {
      const recipeIds = new Set(currentRecipeIds)
      recipeIds.add(recipeId)
      return await RecipeService.updateMenuRecipes(menuId, Array.from(recipeIds))
    } catch (error) {
      console.error('Failed to add recipe to menu:', error)
      return false
    }
  }

  static async addAllToCurrentMenu(recipeIds: number[]): Promise<boolean> {
    try {
      const currentMenu = await RecipeService.getCurrentMenu()
      const mergedIds = new Set(currentMenu.recipes.map((recipe) => recipe.id))
      recipeIds.forEach((id) => mergedIds.add(id))
      return await RecipeService.updateMenuRecipes(currentMenu.id, Array.from(mergedIds))
    } catch (error) {
      console.error('Failed to add recipes to current menu:', error)
      return false
    }
  }

  static async removeFromMenu(menuId: number, recipeId: number, currentRecipeIds: number[]): Promise<boolean> {
    try {
      const recipeIds = currentRecipeIds.filter((id) => id !== recipeId)
      return await RecipeService.updateMenuRecipes(menuId, recipeIds)
    } catch (error) {
      console.error('Failed to remove recipe from menu:', error)
      return false
    }
  }
}
