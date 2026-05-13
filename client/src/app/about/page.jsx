'use client';

import { motion } from 'framer-motion';
import {
  FiMapPin,
  FiClock,
  FiPhone,
  FiMail,
  FiCoffee
} from 'react-icons/fi';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: custom => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.15, duration: 0.4 }
  })
};

export default function AboutPage() {
  const mapQuery = encodeURIComponent('г. Ставрополь, ул. Ленина, 484, ресторан Ботаника');

  return (
    <div className="bg-white text-gray-800">
      {/* Заголовок */}
      <section className="max-w-3xl mx-auto text-center py-12 px-4">
        <motion.h1
          className="text-3xl sm:text-4xl font-bold text-green-700"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={0}
        >
          О рестобаре «Ботаника»
        </motion.h1>
        <motion.p
          className="mt-4 text-gray-600"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={1}
        >
          Добро пожаловать в «Ботанику» — уютный и самый зеленый рестобар в Ставрополе.  
          Авторская кухня, живая музыка и атмосфера, в которую хочется возвращаться.
        </motion.p>
      </section>

      {/* Контакты и карта */}
      <section className="max-w-6xl mx-auto grid gap-8 px-4 py-12 md:grid-cols-2 items-stretch">
        {/* Левая колонка: контакты */}
        <motion.div
          className="space-y-8"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {[
            {
              icon: FiMapPin,
              title: 'Адрес',
              lines: ['г. Ставрополь', 'ул. Ленина, д. 484']
            },
            {
              icon: FiClock,
              title: 'Режим работы',
              lines: ['Пн–Ср: Выходной', 'Четверг: 11:00–23:00','Пт–Сб: 11:00–02:00', 'Вс: 11:00–23:00']
            },
            {
              icon: FiPhone,
              title: 'Телефон',
              lines: [
                'Бронь столов, банкеты и мероприятия : +7‒934‒048‒44‒84',
              ]
            },
            {
              icon: FiMail,
              title: 'E-mail',
              lines: ['botanica.rest@mail.ru']
            },
            {
              icon: FiCoffee,
              title: 'Приглашаем',
              lines: ['Забронируйте столик и проведите незабываемый вечер в самом зелёном уголке Ставрополя']
            }
          ].map((block, i) => {
            const Icon = block.icon;
            return (
              <motion.div
                key={i}
                className="flex items-start gap-4"
                variants={itemVariants}
                custom={i + 2}
              >
                <Icon className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">{block.title}</h3>
                  {block.lines.map((line, idx) => (
                    <p key={idx} className="text-gray-600">
                      {line.includes('@') ? (
                        <a
                          href={`mailto:${line}`}
                          className="text-green-600 hover:underline"
                        >
                          {line}
                        </a>
                      ) : (
                        line
                      )}
                    </p>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Правая колонка: Яндекс.Карта */}
        <motion.div
          className="h-full min-h-[400px] rounded-lg overflow-hidden shadow-lg"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={7}
        >
          <iframe
            src={`https://yandex.ru/map-widget/v1/?mode=search&text=${mapQuery}&z=17`}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            className="block"
            title="Карта проезда"
          />
        </motion.div>
      </section>
    </div>
  );
}