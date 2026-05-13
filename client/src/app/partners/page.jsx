'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  FiUsers,
  FiMusic,
  FiCamera,
  FiGift,
  FiCalendar,
  FiSun,
  FiCoffee,
  FiStar,
  FiDroplet,
  FiHeart,
  FiSmile,
  FiMessageCircle
} from 'react-icons/fi';

const features = [
  { icon: FiUsers,        title: 'Банкеты до 100 гостей',     description: 'Просторные VIP комнаты, банкетный зал и зелёный интерьер для вашего праздника' },
  { icon: FiMusic,        title: 'Музыка',             description: 'Джазовые вечера, кавер-группы и диджей-сеты по выходным' },
  { icon: FiCamera,       title: 'Фотозона',                 description: 'Уютные уголки для красивых фотографий в интерьере рестобара' },
  { icon: FiGift,         title: 'Подарочные сертификаты',   description: 'Сертификат на ужин, дегустацию или мероприятие — лучший подарок' },
  { icon: FiCalendar,     title: 'Тематические вечеринки',   description: 'Вечеринки 90-х, стендапы, винные дегустации и квизы' },
  { icon: FiSun,          title: 'Зелёный уголок',           description: 'Зелёный интерьер с растениями и уютным освещением' },
  { icon: FiCoffee,       title: 'Индивидуальный подход',    description: 'Разработаем предзаказ под ваш вкус и бюджет вместе с шеф-поваром' },
  { icon: FiStar,         title: 'Свадебные вечера',         description: 'Романтическая атмосфера и полное сопровождение торжества' },
  { icon: FiDroplet,      title: 'Коктейльное меню',         description: 'Авторские коктейли и барная карта для вашего мероприятия' },
  { icon: FiHeart,        title: 'Корпоративы',              description: 'Закрытые мероприятия для компаний с фуршетом и программой' },
  { icon: FiSmile,        title: 'Особый случай',            description: 'Дни рождения, юбилеи и любые значимые события — сделаем праздник незабываемым' },
  { icon: FiMessageCircle,title: 'Всегда рядом',             description: 'Администратор сопровождает мероприятие от начала и до конца — вы просто отдыхаете' }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function PartnersPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero */}
      <section className="max-w-3xl mx-auto text-center py-16 px-4">
        <motion.h1
          className="text-3xl sm:text-4xl font-bold text-green-700"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
        >
          Мероприятия и банкеты в «Ботанике»
        </motion.h1>
        <motion.p
          className="mt-4 text-gray-600"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={1}
        >
          Организуем ваш праздник под ключ — от дня рождения до свадьбы. Уютная атмосфера, музыка и авторское меню.
        </motion.p>
        <motion.div
          className="mt-6"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={2}
        >
          <Link
            href="/"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg transition"
          >
            Вернуться на главную
          </Link>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={idx}
                className="bg-gray-50 hover:bg-gray-100 rounded-lg p-6 flex flex-col items-center text-center transition"
                variants={itemVariants}
              >
                <div className="p-3 bg-green-100 rounded-full">
                  <Icon className="text-green-600 w-6 h-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-gray-600">{f.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto text-center px-4">
          <motion.p
            className="text-gray-700 mb-6"
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            Хотите забронировать дату или узнать подробнее? Свяжитесь с нами или вернитесь на главную.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            custom={1}
          >
            <Link
              href="/"
              className="inline-block border-2 border-green-600 hover:bg-green-600 hover:text-white text-green-600 font-medium px-6 py-3 rounded-lg transition"
            >
              На главную
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}