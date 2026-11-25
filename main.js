const sequelize = require('./database');
const seed = require('./seed');
const {
  getUsersWithRecentPosts,
  getAllAuthorsIncludingEmpty,
  getStudentsInAdvancedCourses,
  getOrdersWithBulkItems,
  getActiveUsersWithPublishedPosts,
} = require('./functions');

async function main() {
  try {
    await seed();

    console.log('\n--- Задание 1: Пользователи с постами после 2026-11-01 ---');
    console.log(JSON.stringify(await getUsersWithRecentPosts(), null, 2));

    console.log('\n--- Задание 2: Все авторы, включая без книг ---');
    console.log(JSON.stringify(await getAllAuthorsIncludingEmpty(), null, 2));

    console.log('\n--- Задание 3: Студенты на курсах с credits > 3 ---');
    console.log(JSON.stringify(await getStudentsInAdvancedCourses(), null, 2));

    console.log('\n--- Задание 4: Заказы с товарами quantity > 2 ---');
    console.log(JSON.stringify(await getOrdersWithBulkItems(), null, 2));

    console.log('\n--- Задание 5: Активные пользователи с опубликованными постами ---');
    console.log(JSON.stringify(await getActiveUsersWithPublishedPosts(), null, 2));
    
  } catch (error) {
    console.error(error);
  } finally {
    await sequelize.close();
  }
}

main();