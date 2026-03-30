import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const AdminPage = () => {
    const [menu, setMenu] = useState([]);
    const [newDish, setNewDish] = useState({ dish: '', price: '', image: '' });
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ dish: '', price: '', image: '' });

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        try {
            const res = await api.get('/menu');
            setMenu(res.data);
        } catch (err) {
            console.error("Failed to fetch menu");
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/menu', newDish);
            setNewDish({ dish: '', price: '', image: '' });
            fetchMenu();
        } catch (err) {
            alert("Add failed");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this item?")) return;
        try {
            await api.delete(`/menu/${id}`);
            fetchMenu();
        } catch (err) {
            alert("Delete failed");
        }
    };

    const startEdit = (item) => {
        setEditingId(item._id);
        setEditForm({ dish: item.dish, price: item.price, image: item.image });
    };

    const handleUpdate = async (id) => {
        try {
            await api.put(`/menu/${id}`, editForm);
            setEditingId(null);
            fetchMenu();
        } catch (err) {
            alert("Update failed");
        }
    };

    return (
        <div className="container" style={{ paddingTop: '40px' }}>
            <h1 style={{ marginBottom: '40px' }}>Admin Dashboard</h1>

            {/* ADD FORM */}
            <div className="auth-card">
                <h2 style={{ marginBottom: '20px' }}>Add New Dish</h2>
                <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '12px', alignItems: 'end' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <small style={{ fontWeight: 800 }}>DISH NAME</small>
                        <input 
                            placeholder="e.g. Pasta" 
                            style={{ marginBottom: 0 }}
                            value={newDish.dish}
                            onChange={(e) => setNewDish({ ...newDish, dish: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <small style={{ fontWeight: 800 }}>PRICE (₹)</small>
                        <input 
                            type="number" 
                            placeholder="199" 
                            style={{ marginBottom: 0 }}
                            value={newDish.price}
                            onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <small style={{ fontWeight: 800 }}>IMAGE URL</small>
                        <input 
                            placeholder="https://..." 
                            style={{ marginBottom: 0 }}
                            value={newDish.image}
                            onChange={(e) => setNewDish({ ...newDish, image: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" style={{ padding: '16px', width: 'auto' }}><Plus size={20} /></button>
                </form>
            </div>

            {/* MENU TABLE */}
            <div className="auth-card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'var(--accent)', color: 'white' }}>
                            <th style={{ padding: '20px', textAlign: 'left' }}>Dish</th>
                            <th style={{ padding: '20px', textAlign: 'left' }}>Price</th>
                            <th style={{ padding: '20px', textAlign: 'left' }}>Image URL</th>
                            <th style={{ padding: '20px', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {menu.map(item => (
                            <tr key={item._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                <td style={{ padding: '20px' }}>
                                    {editingId === item._id ? (
                                        <input value={editForm.dish} onChange={(e) => setEditForm({ ...editForm, dish: e.target.value })} style={{ marginBottom: 0 }} />
                                    ) : item.dish}
                                </td>
                                <td style={{ padding: '20px' }}>
                                    {editingId === item._id ? (
                                        <input type="number" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} style={{ marginBottom: 0 }} />
                                    ) : `₹${item.price}`}
                                </td>
                                <td style={{ padding: '20px' }}>
                                    {editingId === item._id ? (
                                        <input value={editForm.image} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} style={{ marginBottom: 0 }} />
                                    ) : (
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '200px', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {item.image}
                                        </span>
                                    )}
                                </td>
                                <td style={{ padding: '20px', textAlign: 'right' }}>
                                    {editingId === item._id ? (
                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                            <button onClick={() => handleUpdate(item._id)} style={{ padding: '10px', width: 'auto', background: '#4CAF50' }}><Save size={16} /></button>
                                            <button onClick={() => setEditingId(null)} style={{ padding: '10px', width: 'auto', background: '#f44336' }}><X size={16} /></button>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                            <button onClick={() => startEdit(item)} style={{ padding: '10px', width: 'auto', background: 'var(--accent-soft)' }}><Edit2 size={16} /></button>
                                            <button onClick={() => handleDelete(item._id)} style={{ padding: '10px', width: 'auto', background: '#333' }}><Trash2 size={16} /></button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPage;
