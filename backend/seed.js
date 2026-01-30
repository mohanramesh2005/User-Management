const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const sampleUsers = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '1234567890',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA',
    dateOfBirth: new Date('1990-01-15'),
    gender: 'Male'
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '2345678901',
    address: '456 Oak Avenue',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    country: 'USA',
    dateOfBirth: new Date('1992-05-20'),
    gender: 'Female'
  },
  {
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'michael.j@example.com',
    phone: '3456789012',
    address: '789 Pine Road',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    country: 'USA',
    dateOfBirth: new Date('1988-11-30'),
    gender: 'Male'
  },
  {
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@example.com',
    phone: '4567890123',
    address: '321 Elm Street',
    city: 'Houston',
    state: 'TX',
    zipCode: '77001',
    country: 'USA',
    dateOfBirth: new Date('1995-03-12'),
    gender: 'Female'
  },
  {
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@example.com',
    phone: '5678901234',
    address: '654 Maple Drive',
    city: 'Phoenix',
    state: 'AZ',
    zipCode: '85001',
    country: 'USA',
    dateOfBirth: new Date('1987-08-25'),
    gender: 'Male'
  },
  {
    firstName: 'Sarah',
    lastName: 'Martinez',
    email: 'sarah.m@example.com',
    phone: '6789012345',
    address: '987 Cedar Lane',
    city: 'Philadelphia',
    state: 'PA',
    zipCode: '19101',
    country: 'USA',
    dateOfBirth: new Date('1993-06-18'),
    gender: 'Female'
  },
  {
    firstName: 'James',
    lastName: 'Anderson',
    email: 'james.anderson@example.com',
    phone: '7890123456',
    address: '147 Birch Court',
    city: 'San Antonio',
    state: 'TX',
    zipCode: '78201',
    country: 'USA',
    dateOfBirth: new Date('1991-12-05'),
    gender: 'Male'
  },
  {
    firstName: 'James',
    lastName: 'A',
    email: 'james.a@example.com',
    phone: '7890123478',
    address: '147 Birch Court',
    city: 'San Antonio city',
    state: 'TX',
    zipCode: '78201',
    country: 'USA',
    dateOfBirth: new Date('1991-02-05'),
    gender: 'Male'
  },
  {
    firstName: 'Lisa',
    lastName: 'Taylor',
    email: 'lisa.taylor@example.com',
    phone: '8901234567',
    address: '258 Spruce Way',
    city: 'San Diego',
    state: 'CA',
    zipCode: '92101',
    country: 'USA',
    dateOfBirth: new Date('1994-02-28'),
    gender: 'Female'
  },
  {
    firstName: 'Robert',
    lastName: 'Thomas',
    email: 'robert.thomas@example.com',
    phone: '9012345678',
    address: '369 Willow Path',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75201',
    country: 'USA',
    dateOfBirth: new Date('1989-09-14'),
    gender: 'Male'
  },
  {
    firstName: 'Jennifer',
    lastName: 'Garcia',
    email: 'jennifer.garcia@example.com',
    phone: '1230984567',
    address: '741 Aspen Circle',
    city: 'San Jose',
    state: 'CA',
    zipCode: '95101',
    country: 'USA',
    dateOfBirth: new Date('1996-07-22'),
    gender: 'Female'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Insert sample users
    await User.insertMany(sampleUsers);
    console.log('Sample users inserted successfully');

    // Display summary
    const count = await User.countDocuments();
    console.log(`Total users in database: ${count}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
