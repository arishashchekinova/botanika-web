'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@nextui-org/react';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import ProductTable from '../components/ProductTable';
import { useCart } from '@/context/CartContext';
import { FiCoffee, FiSun, FiMusic, FiStar } from 'react-icons/fi';

const heroVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 }
  })
};

const features = [
  { icon: FiCoffee, title: 'Авторская кухня', desc: 'Уникальные блюда от шеф-повара' },
  { icon: FiSun, title: 'Уютная атмосфера', desc: 'Зелёный уголок в Ставрополе' },
  { icon: FiMusic, title: 'Увлекательные мероприятия', desc: 'Вечеринки 90-х, стендапы, диджей-сеты и многое другое' },
  { icon: FiStar, title: 'Высокий сервис', desc: 'Внимательное обслуживание и уютный интерьер' }
];

const categories = [
  { id: 1, name: 'Горячие блюда', image: '/images/hot.jpg' },
  { id: 2, name: 'Первые блюда', image: '/images/soup.jpg' },
  { id: 3, name: 'Салаты и закуски', image: '/images/salad.jpg' },
  { id: 4, name: 'Десерты', image: '/images/dessert.jpg' }
];

export default function HomePage() {
  const { cart, addToCart } = useCart();
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const productsRef = useRef(null);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex-1">
      {/* Hero */}
      <motion.section
        className="relative h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/tropical-leaves-background_52683-37565.avif')" }}
        initial="hidden"
        animate="visible"
        variants={heroVariants}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-6 flex flex-col items-start justify-center h-full text-white">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold leading-tight"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            custom={0}
          >
            Рестобар «Ботаника» в Ставрополе
          </motion.h1>
          <motion.p
            className="mt-4 text-lg max-w-xl"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            custom={1}
          >
            Авторская кухня, уютный зелёный уголок и уникальные мероприятия.
          </motion.p>

          <motion.div
            className="flex gap-6 mt-8"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            custom={2}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Button
                size="xl"
                className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transition"
                onClick={scrollToProducts}
              >
                Меню
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link href="/about" passHref>
                <Button
                  size="xl"
                  variant="bordered"
                  className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-green-600 transition"
                >
                  О ресторане
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Почему выбирают нас */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Почему выбирают нас</h2>
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center p-6 border rounded-lg hover:shadow-lg transition"
                variants={fadeInUp}
                custom={i}
              >
                <f.icon className="text-4xl text-green-600" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-gray-600">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Категории меню */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Наше меню</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {categories.map((c, i) => (
              <motion.div
                key={i}
                onClick={() => {
                  setSelectedCategoryId(c.id);
                  scrollToProducts();
                }}
                className="overflow-hidden rounded-lg shadow-lg group bg-white cursor-pointer"
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="w-full h-48 bg-green-100 flex items-center justify-center text-green-600 text-6xl">
                  {i === 0 && '🍖'}
                  {i === 1 && '🍜'}
                  {i === 2 && '🥗'}
                  {i === 3 && '🍰'}
                </div>
                <h3 className="mt-4 mb-4 text-center text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                  {c.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Таблица товаров */}
      <section ref={productsRef} className="bg-white py-12">
        <div className="container mx-auto px-6">
          <ProductTable
            selectedCategoryId={selectedCategoryId}
            cart={cart}
            addToCart={addToCart}
          />
        </div>
      </section>

      <Footer />
      <CartDrawer />
    </div>
  );
}