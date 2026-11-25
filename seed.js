const {
	sequelize,
	User,
	Post,
	Author,
	Book,
	Student,
	Course,
	Enrollment,
	Order,
	Item,
} = require("./models");

async function seed() {
	await sequelize.sync({ force: true });

	const users = await User.bulkCreate([
		{ name: "Alice", email: "alice@example.com", isActive: true },
		{ name: "Bob", email: "bob@example.com", isActive: true },
		{ name: "Charlie", email: "charlie@example.com", isActive: false },
	]);

	await Post.bulkCreate([
		{
			title: "Alice Post 1",
			publishedAt: new Date("2023-02-01"),
			status: "published",
			authorId: users[0].id,
		},
		{
			title: "Alice Post 2",
			publishedAt: new Date("2022-12-15"),
			status: "draft",
			authorId: users[0].id,
		},
		{
			title: "Bob Post 1",
			publishedAt: new Date("2023-03-10"),
			status: "published",
			authorId: users[1].id,
		},
		{
			title: "Bob Post 2",
			publishedAt: new Date("2023-01-20"),
			status: "archived",
			authorId: users[1].id,
		},
	]);

	const authors = await Author.bulkCreate([
		{ firstName: "Leo", lastName: "Tolstoy", country: "Russia" },
		{ firstName: "Fyodor", lastName: "Dostoevsky", country: "Russia" },
		{ firstName: "Jane", lastName: "Austen", country: "UK" },
	]);

	await Book.bulkCreate([
		{
			title: "War and Peace",
			year: 1869,
			genre: "Novel",
			authorId: authors[0].id,
		},
		{
			title: "Anna Karenina",
			year: 1877,
			genre: "Novel",
			authorId: authors[0].id,
		},
		{
			title: "Crime and Punishment",
			year: 1866,
			genre: "Novel",
			authorId: authors[1].id,
		},
	]);

	const students = await Student.bulkCreate([
		{ name: "Ivan", group: "A" },
		{ name: "Maria", group: "B" },
	]);

	const courses = await Course.bulkCreate([
		{ title: "Math", credits: 4 },
		{ title: "Physics", credits: 3 },
		{ title: "Programming", credits: 5 },
	]);

	await Enrollment.bulkCreate([
		{ StudentId: students[0].id, CourseId: courses[0].id, grade: 5 },
		{ StudentId: students[0].id, CourseId: courses[1].id, grade: 4 },
		{ StudentId: students[1].id, CourseId: courses[1].id, grade: 3 },
		{ StudentId: students[1].id, CourseId: courses[2].id, grade: 5 },
	]);

	const orders = await Order.bulkCreate([
		{ number: "ORD-001", status: "paid" },
		{ number: "ORD-002", status: "new" },
	]);

	await Item.bulkCreate([
		{
			productName: "Laptop",
			quantity: 1,
			price: 1000,
			orderId: orders[0].id,
		},
		{ productName: "Mouse", quantity: 3, price: 20, orderId: orders[0].id },
		{
			productName: "Keyboard",
			quantity: 2,
			price: 50,
			orderId: orders[0].id,
		},
		{
			productName: "Monitor",
			quantity: 1,
			price: 300,
			orderId: orders[1].id,
		},
		{
			productName: "USB Cable",
			quantity: 5,
			price: 5,
			orderId: orders[1].id,
		},
	]);

	console.log("Тестовые данные успешно добавлены.");
}

module.exports = seed;
