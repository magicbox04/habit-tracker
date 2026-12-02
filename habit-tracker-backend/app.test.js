import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from './app.js';
import pool from './db.js';
import { describe, it, expect, beforeEach, afterAll } from 'vitest';

beforeEach(async () => {
    await pool.query('TRUNCATE habits, users RESTART IDENTITY CASCADE');
});

afterAll(async () => {
    await pool.end();
});


async function signupAndLogin(email, password = 'pw123456') {
    await request(app).post('/api/auth/signup').send({ email, password });
    const res = await request(app).post('/api/auth/login').send({ email, password });
    return res.body.token;
}

describe('auth', () => {
    it('return 401 if accessed without token', async () => {
        const res = await request(app).get('/api/habits');
        expect(res.status).toBe(401);
    });
});

describe('user isolation', () => {
    it('can not see other users habits', async () => {
        const tokenA = await signupAndLogin ("a@test.com")
        const tokenB = await signupAndLogin ("b@test.com")
        await request(app)
            .post('/api/habits')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({ name: 'Habit for A', expectedDays: ['Mon'] });
        
        const res = await request(app)
            .get('/api/habits')
            .set('Authorization', `Bearer ${tokenB}`)

        expect(res.status).toBe(200)
        expect(res.body).toEqual([])
    })
})

describe('delete check', ()=>{
    it('user cannot delete other user data', async () => {
        const tokenA = await signupAndLogin ("a@test.com")
        const tokenB = await signupAndLogin ("b@test.com")
        const aResponse = await request(app)
            .post('/api/habits')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({ name: 'Habit for A', expectedDays: ['Mon'] });

        const habitId = aResponse.body.id
        
        const res = await request(app)
            .delete(`/api/habits/${habitId}`)
            .set('Authorization', `Bearer ${tokenB}`)
    
        expect(res.status).toBe(404)

        const after = await request(app)
            .get('/api/habits')
            .set('Authorization', `Bearer ${tokenA}`);
        
            expect(after.body).toHaveLength(1);
    })
})

describe('edit check', ()=>{
    it('user cannot edit other user data', async () => {
        const tokenA = await signupAndLogin ("a@test.com")
        const tokenB = await signupAndLogin ("b@test.com")
        const aResponse = await request(app)
            .post('/api/habits')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({ name: 'Habit for A', expectedDays: ['Mon'] });

        const habitId = aResponse.body.id
        
        const res = await request(app)
            .put(`/api/habits/${habitId}`)
            .set('Authorization', `Bearer ${tokenB}`)
            .send({ name: 'Hacked', expectedDays: ['Tue'], completedDates: [] });
    
        expect(res.status).toBe(404)

        const after = await request(app)
            .get('/api/habits')
            .set('Authorization', `Bearer ${tokenA}`);
        
        expect(after.body[0].name).toBe('Habit for A');
    })
})