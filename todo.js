// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

/**
 * Kiểm tra chuỗi ngày đúng mẫu YYYY-MM-DD và có thật trên lịch.
 */
function parseValidDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    fail(`Ngày sai định dạng YYYY-MM-DD: "${text}".`);
  }
  const [year, month, day] = text.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    fail(`Ngày không có thật trên lịch: "${text}".`);
  }
  return text;
}

function add(args) {
  const hanIndex = args.indexOf('--han');
  let title = '';
  let due = null;

  if (hanIndex === -1) {
    title = args.join(' ').trim();
    if (title === '') fail('Tên việc không được rỗng.');
  } else {
    if (hanIndex === args.length - 1) fail('Thiếu giá trị ngày sau --han.');
    if (args.length - hanIndex > 2) {
      fail('Tùy chọn --han <YYYY-MM-DD> phải đặt ở cuối lệnh.');
    }
    title = args.slice(0, hanIndex).join(' ').trim();
    if (title === '') fail('Tên việc không được rỗng.');
    due = parseValidDate(args[hanIndex + 1]);
  }

  const data = load();
  const task = due
    ? { id: data.nextId, title, done: false, due }
    : { id: data.nextId, title, done: false };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  if (due) {
    console.log(`Đã thêm #${task.id}: ${task.title} (hạn ${task.due})`);
  } else {
    console.log(`Đã thêm #${task.id}: ${task.title}`);
  }
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const dueSuffix = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${dueSuffix}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số>');
}
commands[command](args);
