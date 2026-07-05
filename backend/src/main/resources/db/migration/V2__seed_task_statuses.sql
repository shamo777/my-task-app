INSERT INTO task_statuses (id, code, name, sort_order, color) VALUES
(1, 'todo', '未着手', 1, 'gray'),
(2, 'doing', '対応中', 2, 'blue'),
(3, 'review', 'レビュー待ち', 3, 'amber'),
(4, 'done', '完了', 4, 'green')
ON CONFLICT (id) DO NOTHING;
