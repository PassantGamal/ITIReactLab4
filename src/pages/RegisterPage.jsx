import { useState } from 'react';
import { useNavigate } from 'react-router';

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = 'Name is required';

    if (!formData.email.trim())
      newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email format';

    if (!formData.username.trim())
      newErrors.username = 'Username is required';
    else if (/\s/.test(formData.username))
      newErrors.username = 'Username must not contain spaces';

    if (!formData.password)
      newErrors.password = 'Password is required';
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[*@%$#]).{8,}$/.test(formData.password))
      newErrors.password = 'Min 8 chars, uppercase, lowercase, digit & special char (*@%$#)';

    if (!formData.confirmPassword)
      newErrors.confirmPassword = 'Please confirm your password';
    else if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = 'Passwords do not match';

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert(JSON.stringify(formData, null, 2));
    navigate('/');
  };

  return (
    <div className='min-h-screen bg-primary flex items-center justify-center p-8'>
      <div className='bg-white rounded-xl shadow-lg p-8 w-full max-w-md'>
        <h1 className='text-2xl font-bold text-[#5C4033] mb-6 text-center'>
          Register
        </h1>

        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B6F47]'
            />
            {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input
              type='text'
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B6F47]'
            />
            {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Username</label>
            <input
              type='text'
              name='username'
              value={formData.username}
              onChange={handleChange}
              className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B6F47]'
            />
            {errors.username && <p className='text-red-500 text-xs mt-1'>{errors.username}</p>}
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
            <input
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B6F47]'
            />
            {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Confirm Password</label>
            <input
              type='password'
              name='confirmPassword'
              value={formData.confirmPassword}
              onChange={handleChange}
              className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B6F47]'
            />
            {errors.confirmPassword && <p className='text-red-500 text-xs mt-1'>{errors.confirmPassword}</p>}
          </div>

          <button
            type='submit'
            className='bg-[#8B6F47] text-white py-2 rounded-lg hover:bg-[#6F5636] transition font-medium mt-2'
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;