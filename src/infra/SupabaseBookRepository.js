import { supabase } from '../lib/supabaseClient.js';

export default class SupabaseBookRepository {
  constructor() {}

  async getAllBooks() {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('title');

    if (error) {
      console.error('Error fetching books:', error);
      throw new Error('Failed to fetch books');
    }

    return data;
  }

  async getUserBooks(userId) {
    const { data, error } = await supabase
      .from('user_books')
      .select(`
        book_id,
        read_status,
        rating,
        books (*)
      `)
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching user books:', error);
      throw new Error('Failed to fetch user books');
    }

    return data;
  }

  async updateBookStatus(userId, bookId, status, rating = null) {
    const { data, error } = await supabase
      .from('user_books')
      .upsert({
        user_id: userId,
        book_id: bookId,
        read_status: status,
        rating: rating,
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Error updating book status:', error);
      throw new Error('Failed to update book status');
    }

    return data;
  }
}