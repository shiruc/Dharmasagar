import React from 'react';
import { GodImage } from '../types';
import { ZoomIn } from 'lucide-react';
import { motion } from 'motion/react';

const MOCK_IMAGES: GodImage[] = [
  { id: '1', name: 'Kedarnath Jyotirlinga', description: 'One of the twelve Jyotirlingas of Lord Shiva in the Himalayas', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/960px-Kedarnath_Temple_in_Rainy_season.jpg' },
  { id: '2', name: 'Shri Ram Janmabhoomi', description: 'The grand temple of Ram Lalla in Ayodhya', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg/960px-Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg' },
  { id: '3', name: 'Lord Shiva Vigrah', description: 'The majestic form of Mahadev at Murudeshwar', url: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Shiva_Statue_Murdeshwara_Temple.jpg' },
  { id: '4', name: 'Prem Mandir, Vrindavan', description: 'Divine temple dedicated to Radha Krishna', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/PremMandirSideViewFromCanteen.jpg/960px-PremMandirSideViewFromCanteen.jpg' },
  { id: '5', name: 'Tirupati Balaji Temple', description: 'Abode of Lord Venkateshwara in Andhra Pradesh', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg' },
  { id: '6', name: 'Jagannath Puri', description: 'Sacred abode of Lord Jagannath in Odisha', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Shri_Jagannath_temple.jpg/960px-Shri_Jagannath_temple.jpg' },
  { id: '7', name: 'Meenakshi Amman', description: 'Historic Hindu temple in Madurai, Tamil Nadu', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/960px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg' },
  { id: '8', name: 'Badrinath Temple', description: 'Sacred pilgrimage site in Uttarakhand', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Badrinath_Temple_%2C_Uttarakhand.jpg/960px-Badrinath_Temple_%2C_Uttarakhand.jpg' },
  { id: '9', name: 'Mahakaleshwar Jyotirlinga', description: 'Fierce form of Lord Shiva in Ujjain', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Mahakaleshwar_Temple%2C_Ujjain.jpg/960px-Mahakaleshwar_Temple%2C_Ujjain.jpg' },
  { id: '10', name: 'Ramanathaswamy Temple', description: 'Sacred Jyotirlinga in Rameshwaram', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Ramanathaswamy_temple7.JPG/960px-Ramanathaswamy_temple7.JPG' },
  { id: '11', name: 'Dwarkadhish Temple', description: 'The grand temple of Lord Krishna in Dwarka', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Dwarakadheesh_Temple%2C_2014.jpg/960px-Dwarakadheesh_Temple%2C_2014.jpg' },
  { id: '12', name: 'Shree Siddhivinayak', description: 'Beloved Lord Ganesha in Mumbai', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Shree_Siddhivinayak_Temple_Mumbai.jpg/960px-Shree_Siddhivinayak_Temple_Mumbai.jpg' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const Gallery: React.FC = () => {
  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
       <div className="text-center mb-12">
        <motion.h2 variants={itemVariants} className="text-4xl font-serif font-bold text-gray-900 mb-4">Divine Darshan</motion.h2>
        <motion.p variants={itemVariants} className="text-gray-600 max-w-2xl mx-auto">
          Visual representations of the divine and the spiritual journey. Meditate upon these sacred forms.
        </motion.p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {MOCK_IMAGES.map((img) => (
          <motion.div 
            variants={itemVariants}
            key={img.id} 
            className="break-inside-avoid group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
          >
            <img 
              src={img.url} 
              alt={img.name} 
              className="w-full h-auto transform group-hover:scale-110 transition-transform duration-700 ease-out"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white font-bold text-2xl font-serif mb-1">{img.name}</h3>
                <p className="text-gray-300 text-sm">{img.description}</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ZoomIn className="text-white" size={20} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
