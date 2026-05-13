import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [members, setMembers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    plan: 'Monthly',
    joiningDate: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Local Storage Persistence
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('indianGymData')) || [];
    setMembers(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('indianGymData', JSON.stringify(members));
  }, [members]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Helper to format date for display (DD/MM/YYYY)
  const formatDate = (dateStr) => {
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  const validateForm = () => {
    const { name, age, joiningDate, phone } = formData;
    if (!name || !age || !joiningDate) return "Required fields missing!";
    if (age < 15 || age > 80) return "Age must be between 15-80 years.";
    if (phone && !/^[6-9]\d{9}$/.test(phone)) return "Invalid Indian mobile number.";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();
    
    if (validationError) {
      setError(validationError);
      return;
    }

    const newMember = {
      ...formData,
      id: `IN-${Date.now().toString().slice(-6)}`,
      status: 'Active'
    };

    setMembers([newMember, ...members]);
    setSuccess('Registration Successful!');
    setError('');
    setFormData({ name: '', age: '', gender: '', plan: 'Monthly', joiningDate: '', phone: '' });
    setTimeout(() => setSuccess(''), 3000);
  };

  const toggleStatus = (id) => {
    setMembers(members.map(m => 
      m.id === id ? { ...m, status: m.status === 'Active' ? 'Expired' : 'Active' } : m
    ));
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Bharat Fitness Center</h1>
        <p>Premium Health & Wellness Portal</p>
      </header>

      <div className="layout">
        {/* Form Section */}
        <div className="card form-container">
          <h2>New Registration</h2>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Full Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Rahul Sharma" />
            </div>

            <div className="flex-row">
              <div className="field">
                <label>Age *</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="15-80" />
              </div>
              <div className="field">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label>Membership Plan *</label>
              <select name="plan" value={formData.plan} onChange={handleChange}>
                <option value="Monthly">Monthly (₹1,500)</option>
                <option value="Quarterly">Quarterly (₹4,000)</option>
                <option value="Annual">Annual (₹12,000)</option>
              </select>
            </div>

            <div className="field">
              <label>Joining Date *</label>
              <input type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Mobile Number (+91)</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit number" />
            </div>

            {error && <p className="alert error">{error}</p>}
            {success && <p className="alert success">{success}</p>}

            <button type="submit" className="submit-btn">Register Member</button>
          </form>
        </div>

        {/* Display Section */}
        <div className="records-container">
          <h2>Member Directory</h2>
          <div className="grid">
            {members.length === 0 ? <p className="empty">No records found.</p> : 
              members.map(m => (
                <div key={m.id} className="member-card">
                  <span className={`badge ${m.status.toLowerCase()}`}>{m.status}</span>
                  <h3>{m.name}</h3>
                  <div className="details">
                    <p><span>ID:</span> {m.id}</p>
                    <p><span>Plan:</span> {m.plan}</p>
                    <p><span>Joined:</span> {formatDate(m.joiningDate)}</p>
                    {m.phone && <p><span>Contact:</span> +91 {m.phone}</p>}
                  </div>
                  <button onClick={() => toggleStatus(m.id)} className="status-btn">
                    Mark as {m.status === 'Active' ? 'Expired' : 'Active'}
                  </button>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;