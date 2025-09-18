import UserRepository from '../domain/repositories/UserRepository.js';
import { supabase } from '../lib/supabaseClient.js';
import User from '../domain/entities/User.js';
import UserDto from '../domain/dtos/UserDto.js';

export default class SupabaseUserRepository extends UserRepository {
  constructor() { super(); }

  async save(user) {
    const payload = user.toPrimitives();
    
    // here the db will generate the id
    if (!payload.id) {
      delete payload.id;
    }

    const { data, error } = await supabase
      .from('users')
      .insert([payload])
      .select()
      .single();

    if (error) {
      throw new Error(error.message || 'Database error');
    }

    return new UserDto(data);
  }

  async find(id) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .limit(1)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; 

      return null;
    }
    return new UserDto(data);
  }

  async findByEmail(email) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .limit(1)
      .maybeSingle();

    if (error) {
      throw new Error(error.message || 'DB search error');
    }
    return data ? new UserDto(data) : null;
  }
    
    // this part is to get all the users (for admin purposes)
  async getAllUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching users:', error);
      throw new Error(error.message || 'Failed to fetch users');
    }
    return data.map(userData => new UserDto({
      id: userData.id,
      email: userData.email,
      dpi: userData.dpi,
      name: userData.name,
      age: userData.age,
      is_valid: userData.is_valid,
      created_at: userData.created_at
    }));
  }

  async updateUserValidity(userId, isValid) {
    const { data, error } = await supabase
      .from('users')
      .update({ is_valid: isValid })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user validity:', error);
      throw new Error(error.message || 'Failed to update user');
    }

    return new UserDto(data);
  }
}

