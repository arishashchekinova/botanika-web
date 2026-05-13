require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');

const products = [
  // ===== ГОРЯЧИЕ БЛЮДА (categoryId: 1) =====
  { productId: 1,  name: 'Филе дорадо с соусом велот',              description: 'Дорадо, фасоль, брокколи, кабачки, зелень, соус апельсин',                         price: 790,  storage: 40, categoryId: 1 },
  { productId: 2,  name: 'Плато запечённой свинины',                description: 'Свинина, картофель беби, брокколи, капуста брюссельская, морковь мини, соус цахтон',  price: 890,  storage: 40, categoryId: 1 },
  { productId: 3,  name: 'Плато запечённой говядины',               description: 'Говядина, картофель беби, брокколи, капуста брюссельская, морковь мини, соус цахтон', price: 1150, storage: 30, categoryId: 1 },
  { productId: 4,  name: 'Стейк из сёмги с овощами',                description: 'Лосось, спаржа, черри, сливочный соус, соус песто',                                   price: 1650, storage: 30, categoryId: 1 },
  { productId: 5,  name: 'Куриная грудка с сыром и томатами',       description: 'Филе куриной грудки, сыр моцарелла, томатная сальса, микс салата',                     price: 690,  storage: 50, categoryId: 1 },
  { productId: 6,  name: 'Аджахури с курицей',                       description: 'Куриное филе, микс сезонных овощей, зелень, фирменный соус',                           price: 790,  storage: 40, categoryId: 1 },
  { productId: 7,  name: 'Аджахури с говядиной',                     description: 'Говядина, микс сезонных овощей, зелень, фирменный соус',                               price: 850,  storage: 30, categoryId: 1 },
  { productId: 8,  name: 'Фрикасе из куриного филе на кокосовом молоке', description: 'Филе куриной грудки, микс овощей, молоко кокосовое, рис, киноа',                   price: 690,  storage: 40, categoryId: 1 },
  { productId: 9,  name: 'Брокколи с креветками кватформаджи',      description: 'Креветки, брокколи, бекон, сливки, лук порей, сыр моцарелла, пармезан',               price: 760,  storage: 30, categoryId: 1 },
  { productId: 10, name: 'Брокколи с лососем кватформаджи',         description: 'Лосось, брокколи, бекон, сливки, лук порей, сыр моцарелла, пармезан',                 price: 890,  storage: 30, categoryId: 1 },
  { productId: 11, name: 'Шницель с курицей',                        description: 'Куриное филе, соус сырный, сухари панировочные, картофель',                            price: 650,  storage: 50, categoryId: 1 },
  { productId: 12, name: 'Болонтин с курицей',                       description: 'Куриное филе, бекон, чеснок, перец болгарский, сыр гауда, сливочный соус, сальса',    price: 650,  storage: 50, categoryId: 1 },
  { productId: 13, name: 'Филе миньон под соусом демиглас',         description: 'Вырезка из говядины, соус демиглас, картофель беби, лук фиолетовый, тимьян',          price: 1550, storage: 25, categoryId: 1 },

  // ===== ПЕРВЫЕ БЛЮДА (categoryId: 2) =====
  { productId: 14, name: 'Грибной крем-суп',                         description: 'Шампиньоны, сливки',                                                                  price: 450,  storage: 50, categoryId: 2 },
  { productId: 15, name: 'Том ям',                                    description: 'Бульон на основе пасты том ям, креветки, мидии, кальмар, шампиньоны, рис, кинза',    price: 700,  storage: 40, categoryId: 2 },
  { productId: 16, name: 'Борщ',                                      description: 'Классический борщ с говядиной, сало, гренки, зелёный лук',                            price: 600,  storage: 50, categoryId: 2 },
  { productId: 17, name: 'Куриный бульон с цыплёнком',                description: 'Бульон куриный, овощная пассировка, филе куриной грудки, яйцо перепелиное',           price: 420,  storage: 50, categoryId: 2 },

  // ===== САЛАТЫ (categoryId: 3) =====
  { productId: 18, name: 'Лёгкий салат с куриным филе',              description: 'Куриное филе, огурцы, черри, микс салата, фасоль стручковая, лук фиолетовый, соевый соус, кунжут', price: 590, storage: 50, categoryId: 3 },
  { productId: 19, name: 'Салат Ботаника',                            description: 'Говяжья вырезка, микс салата, творожный сыр, черри, огурец',                          price: 790,  storage: 40, categoryId: 3 },
  { productId: 20, name: 'Греческий салат с брынзой',                description: 'Сезонные овощи, сыр брынза, оливки, итальянская заправка',                             price: 530,  storage: 50, categoryId: 3 },
  { productId: 21, name: 'Салат с баклажанами',                       description: 'Микс салата, хрустящий баклажан, черри, сыр брынза, перец болгарский, соус сладкий чили, орех кедровый', price: 590, storage: 40, categoryId: 3 },
  { productId: 22, name: 'Салат с грушей и сыром дорблю',            description: 'Груша свежая, сыр дорблю, рукола, орех кедровый, хлопья миндаля, соус медовый',       price: 690,  storage: 40, categoryId: 3 },
  { productId: 23, name: 'Салат Белле Ви',                            description: 'Креветки, гранатовый соус, яблоко',                                                    price: 790,  storage: 30, categoryId: 3 },
  { productId: 24, name: 'Цезарь с курицей',                           description: 'Микс салата, соус цезарь, черри, яйцо перепелиное, крутоны',                          price: 570,  storage: 50, categoryId: 3 },
  { productId: 25, name: 'Цезарь с креветками',                        description: 'Микс салата, соус цезарь, черри, яйцо перепелиное, крутоны, креветки',                price: 770,  storage: 40, categoryId: 3 },
  { productId: 26, name: 'Салат с лососем и манговой пеной',         description: 'Манговый соус, апельсин, лосось, микс салата, черри',                                  price: 790,  storage: 30, categoryId: 3 },

  // ===== ДЕСЕРТЫ (categoryId: 4) =====
  { productId: 27, name: 'Матча фондан',                               description: 'Зелёная матча, белый шоколад, мороженое',                                             price: 590,  storage: 25, categoryId: 4 },
  { productId: 28, name: 'Штрудель с вишней',                          description: 'Слоёное тесто, вишня, корица, мороженое',                                             price: 550,  storage: 30, categoryId: 4 },
  { productId: 29, name: 'Штрудель с яблоком',                         description: 'Слоёное тесто, яблоко, корица, мороженое',                                            price: 550,  storage: 30, categoryId: 4 },
  { productId: 30, name: 'Банановый муссовый десерт',                 description: 'Бисквит, банановый мусс, шоколад',                                                     price: 400,  storage: 30, categoryId: 4 },
  { productId: 31, name: 'Малиновый муссовый десерт',                 description: 'Мусс ягодный, бисквит, шоколад, конфи малиновый, сахарная вата',                      price: 450,  storage: 25, categoryId: 4 },
  { productId: 32, name: 'Черничный муссовый десерт',                 description: 'Мусс ягодный, бисквит, шоколад, конфи черничный, сахарная вата',                      price: 450,  storage: 25, categoryId: 4 },
  { productId: 33, name: 'Шу с вишней',                                description: 'Воздушное тесто с хрустящей корочкой, начинка из крема и конфитюра из вишни',        price: 330,  storage: 35, categoryId: 4 },
  { productId: 34, name: 'Бельгийские вафли с шоколадом',            description: 'Бельгийские вафли с шоколадным топпингом',                                             price: 390,  storage: 40, categoryId: 4 },
  { productId: 35, name: 'Бельгийские вафли с клубничным конфи',     description: 'Бельгийские вафли с клубничным конфитюром',                                            price: 390,  storage: 40, categoryId: 4 },
  { productId: 36, name: 'Бельгийские вафли с карамелью',            description: 'Бельгийские вафли с карамельным соусом',                                               price: 390,  storage: 40, categoryId: 4 },
  { productId: 37, name: 'Мороженое в ассортименте',                  description: 'Ванильное, шоколадное, клубничное',                                                    price: 90,   storage: 60, categoryId: 4 }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const categories = await Category.find();
    const categoryMap = new Map(categories.map(c => [c.categoryId, c]));

    await Product.deleteMany();

    for (const p of products) {
      if (!categoryMap.has(p.categoryId)) {
        console.warn(`⚠️ Пропущено: нет категории с ID ${p.categoryId}`);
        continue;
      }

      await Product.create({
        productId: p.productId,
        name: p.name,
        description: p.description,
        price: mongoose.Types.Decimal128.fromString(p.price.toString()),
        storage: p.storage,
        categoryId: p.categoryId,
        category: categoryMap.get(p.categoryId)._id
      });
    }

    console.log('✅ Продукты успешно добавлены');
  } catch (err) {
    console.error('❌ Ошибка при заполнении:', err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();