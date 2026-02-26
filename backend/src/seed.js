import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Worker from './models/Worker.js';
import Franchise from './models/Franchise.js';
import Appointment from './models/Appointment.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  await connectDB();

  await Appointment.deleteMany({});
  await Worker.deleteMany({});
  await User.deleteMany({});
  await Franchise.deleteMany({});

  const admin = await User.create({
    name: 'Admin Principal',
    email: 'admin@barberia.com',
    password: 'admin123',
    phone: '555-0001',
    role: 'admin'
  });

  const cedeA = await Franchise.create({
    name: 'Cede A - Centro',
    description: 'Nuestra sede principal ubicada en el centro de la ciudad. Ambiente moderno y profesional con los mejores servicios de barbería.',
    images: [
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop'
    ],
    address: 'Av. Principal 123, Centro',
    location: { lat: 19.4326, lng: -99.1332 },
    openingHours: {
      monday: { start: '09:00', end: '21:00' },
      tuesday: { start: '09:00', end: '21:00' },
      wednesday: { start: '09:00', end: '21:00' },
      thursday: { start: '09:00', end: '21:00' },
      friday: { start: '09:00', end: '21:00' },
      saturday: { start: '10:00', end: '20:00' },
      sunday: { start: '10:00', end: '18:00' }
    },
    phone: '555-0101'
  });

  const cedeB = await Franchise.create({
    name: 'Cede B - Norte',
    description: 'Sede norte con amplia zona de estacionamiento. Contamos con servicios premium y área de espera cómoda.',
    images: [
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&h=600&fit=crop'
    ],
    address: 'Av. Norte 456, Zona Norte',
    location: { lat: 19.4520, lng: -99.1200 },
    openingHours: {
      monday: { start: '10:00', end: '22:00' },
      tuesday: { start: '10:00', end: '22:00' },
      wednesday: { start: '10:00', end: '22:00' },
      thursday: { start: '10:00', end: '22:00' },
      friday: { start: '10:00', end: '22:00' },
      saturday: { start: '09:00', end: '21:00' },
      sunday: { start: '10:00', end: '18:00' }
    },
    phone: '555-0102'
  });

  const cedeC = await Franchise.create({
    name: 'Cede C - Sur',
    description: 'Nuestra sede más reciente en la zona sur. Instalaciones amplias con tecnología de punta para tu comodidad.',
    images: [
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1512413314625-2968ba16f13d?w=800&h=600&fit=crop'
    ],
    address: 'Av. Sur 789, Zona Sur',
    location: { lat: 19.4100, lng: -99.1500 },
    openingHours: {
      monday: { start: '09:00', end: '20:00' },
      tuesday: { start: '09:00', end: '20:00' },
      wednesday: { start: '09:00', end: '20:00' },
      thursday: { start: '09:00', end: '20:00' },
      friday: { start: '09:00', end: '21:00' },
      saturday: { start: '10:00', end: '19:00' },
      sunday: { start: '00:00', end: '00:00' }
    },
    phone: '555-0103'
  });

  const workerNamesA = [
    { name: 'Carlos Barbero', email: 'carlos@barberia.com', specialties: ['Corte clásico', 'Barba', 'Rasurado'], photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', studies: 'Escuela de Barbería Profesional - 5 años', experience: 'Más de 10 años de experiencia en cortes clásicos y modernos.' },
    { name: 'Pedro Estilista', email: 'pedro@barberia.com', specialties: ['Corte moderno', 'Coloración', 'Peinado'], photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop', studies: 'Instituto de Estilismo y Coloración - 3 años', experience: '8 años de experiencia. Experto en tendencias actuales.' },
    { name: 'Luis Barbero', email: 'luis@barberia.com', specialties: ['Corte clásico', 'Cejas', 'Diseño'], photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', studies: 'Academia de Barbería Clásica', experience: '6 años de experiencia. Especialidad en diseños de cejas.' },
    { name: 'Ana Estilista', email: 'ana@barberia.com', specialties: ['Corte damas', 'Tratamientos', 'Peinado'], photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', studies: 'Escuela de Estilismo Femenino - 4 años', experience: '7 años de experiencia en cortes para damas.' },
    { name: 'Roberto Cortés', email: 'roberto@barberia.com', specialties: ['Corte urbano', 'Barba', 'Fade'], photo: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop', studies: 'Academia de Cortes Urbanos', experience: '5 años especializándose en cortes fade y estilos urbanos.' },
    { name: 'Daniel Rivera', email: 'daniel@barberia.com', specialties: ['Corte clásico', 'Tratamientos capilares', 'Masajes'], photo: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop', studies: 'Instituto de Barbería Avanzada', experience: '9 años de experiencia en tratamientos capilares.' }
  ];

  const workerNamesB = [
    { name: 'Miguel Barberos', email: 'miguel@barberia.com', specialties: ['Corte clásico', 'Barba', 'Tratamientos capilares'], photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop', studies: 'Master en Barbería Avanzada - 2 años', experience: '12 años de experiencia. Especialista en barba delineada.' },
    { name: 'Javier Torres', email: 'javier@barberia.com', specialties: ['Corte moderno', 'Coloración', 'Mechas'], photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop', studies: 'Escuela de Coloración Profesional', experience: '8 años de experiencia en coloración y mechas.' },
    { name: 'Fernando López', email: 'fernando@barberia.com', specialties: ['Corte clásico', 'Rasurado', 'Barba'], photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop', studies: 'Academia de Barbería Clásica', experience: '10 años de experiencia. Maestro del rasurado con navaja.' },
    { name: 'Ricardo Sánchez', email: 'ricardo@barberia.com', specialties: ['Corte urbano', 'Fade', 'Diseño'], photo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop', studies: 'Instituto de Cortes Modernos', experience: '6 años especializándose en fade y diseños.' },
    { name: 'Andrea Pérez', email: 'andrea@barberia.com', specialties: ['Corte damas', 'Tratamientos', 'Extensiones'], photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop', studies: 'Escuela de Estilismo Femenino', experience: '7 años en cortes y tratamientos para damas.' },
    { name: 'Diego Hernández', email: 'diego@barberia.com', specialties: ['Corte clásico', 'Barba', 'Afeitado'], photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop', studies: 'Escuela de Barbería Premium', experience: '11 años de experiencia en servicios premium.' }
  ];

  const workerNamesC = [
    { name: 'Gabriel Morales', email: 'gabriel@barberia.com', specialties: ['Corte clásico', 'Barba', 'Rasurado'], photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', studies: 'Escuela de Barbería Profesional', experience: '9 años de experiencia general.' },
    { name: 'Santiago Ruiz', email: 'santiago@barberia.com', specialties: ['Corte moderno', 'Coloración', 'Styling'], photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', studies: 'Instituto de Estilismo', experience: '5 años en estilos modernos.' },
    { name: 'Eduardo Castro', email: 'eduardo@barberia.com', specialties: ['Corte urbano', 'Fade', 'Tattoo'], photo: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop', studies: 'Academia de Cortes Urbanos', experience: '4 años con especialidad en fade.' },
    { name: 'Verónica Blanco', email: 'veronica@barberia.com', specialties: ['Corte damas', 'Peinado', 'Tratamientos'], photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', studies: 'Escuela de Estilismo', experience: '6 años en estilismo femenino.' },
    { name: 'Marco Antonio', email: 'marco@barberia.com', specialties: ['Corte clásico', 'Barba', 'Cejas'], photo: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop', studies: 'Academia de Barbería Clásica', experience: '8 años en barbería clásica.' },
    { name: 'Pablo Navarro', email: 'pablo@barberia.com', specialties: ['Corte moderno', 'Coloración', 'Tratamientos'], photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop', studies: 'Instituto de Coloración', experience: '5 años en coloración profesional.' }
  ];

  const allWorkers = [];
  const defaultSchedule = {
    monday: { start: '09:00', end: '18:00', enabled: true },
    tuesday: { start: '09:00', end: '18:00', enabled: true },
    wednesday: { start: '09:00', end: '18:00', enabled: true },
    thursday: { start: '09:00', end: '18:00', enabled: true },
    friday: { start: '09:00', end: '18:00', enabled: true },
    saturday: { start: '10:00', end: '16:00', enabled: true },
    sunday: { start: '00:00', end: '00:00', enabled: false }
  };

  for (const w of workerNamesA) {
    const user = await User.create({ name: w.name, email: w.email, password: 'worker123', phone: `555-${Math.floor(1000 + Math.random() * 9000)}`, role: 'client' });
    const worker = await Worker.create({ userId: user._id, franchiseId: cedeA._id, specialties: w.specialties, photo: w.photo, studies: w.studies, experience: w.experience, schedule: defaultSchedule });
    allWorkers.push(worker);
  }

  for (const w of workerNamesB) {
    const user = await User.create({ name: w.name, email: w.email, password: 'worker123', phone: `555-${Math.floor(1000 + Math.random() * 9000)}`, role: 'client' });
    const worker = await Worker.create({ userId: user._id, franchiseId: cedeB._id, specialties: w.specialties, photo: w.photo, studies: w.studies, experience: w.experience, schedule: defaultSchedule });
    allWorkers.push(worker);
  }

  for (const w of workerNamesC) {
    const user = await User.create({ name: w.name, email: w.email, password: 'worker123', phone: `555-${Math.floor(1000 + Math.random() * 9000)}`, role: 'client' });
    const worker = await Worker.create({ userId: user._id, franchiseId: cedeC._id, specialties: w.specialties, photo: w.photo, studies: w.studies, experience: w.experience, schedule: defaultSchedule });
    allWorkers.push(worker);
  }

  const clientFirstNames = ['Juan', 'María', 'José', 'Ana', 'Luis', 'Carmen', 'Pedro', 'Laura', 'Jorge', 'Sofia', 'Antonio', 'Isabel', 'Miguel', 'Elena', 'David', 'Patricia', 'Francisco', 'Monica', 'Carlos', 'Rosa', 'Javier', 'Dolores', 'Sergio', 'Margarita', 'Alejandro', 'Teresa', 'Ricardo', 'Claudia', 'Gabriel', 'Veronica'];
  const clientLastNames = ['García', 'Martínez', 'López', 'Rodríguez', 'Hernández', 'González', 'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Reyes', 'Cruz', 'Morales', 'Ortiz', 'Gutiérrez', 'Chávez'];

  const clients = [];
  for (let i = 0; i < 25; i++) {
    const firstName = clientFirstNames[Math.floor(Math.random() * clientFirstNames.length)];
    const lastName = clientLastNames[Math.floor(Math.random() * clientLastNames.length)];
    const client = await User.create({
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
      password: 'client123',
      phone: `555-${Math.floor(1000 + Math.random() * 9000)}`,
      role: 'client'
    });
    clients.push(client);
  }

  const services = ['Corte de cabello', 'Corte y barba', 'Barba', 'Rasurado', 'Coloración', 'Tratamiento capilar', 'Corte moderno', 'Corte clásico'];
  const statuses = ['confirmed', 'pending', 'completed'];

  for (let dayOffset = 0; dayOffset < 5; dayOffset++) {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    date.setHours(0, 0, 0, 0);

    for (let i = 0; i < 30; i++) {
      const client = clients[Math.floor(Math.random() * clients.length)];
      const worker = allWorkers[Math.floor(Math.random() * allWorkers.length)];
      const hour = 9 + Math.floor(Math.random() * 10);
      const minute = Math.random() > 0.5 ? '00' : '30';
      const time = `${hour.toString().padStart(2, '0')}:${minute}`;
      const service = services[Math.floor(Math.random() * services.length)];
      
      let status;
      if (dayOffset === 0) {
        status = Math.random() > 0.3 ? 'confirmed' : 'pending';
      } else if (dayOffset < 3) {
        status = statuses[Math.floor(Math.random() * statuses.length)];
      } else {
        status = 'completed';
      }

      await Appointment.create({
        userId: client._id,
        workerId: worker._id,
        franchiseId: worker.franchiseId,
        date: date,
        time: time,
        status: status,
        service: service
      });
    }
  }

  console.log('Seed data created successfully!');
  console.log('\nCredenciales de prueba:');
  console.log('Admin: admin@barberia.com / admin123');
  console.log('Cliente: juan.garcia0@email.com / client123');
  console.log('Trabajador: carlos@barberia.com / worker123');
  console.log(`\nTotal: 3 franquicias, ${allWorkers.length} trabajadores, ${clients.length} clientes`);
  
  process.exit(0);
};

seedData();
