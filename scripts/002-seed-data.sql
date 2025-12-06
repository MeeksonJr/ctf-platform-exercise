-- Seed an admin user (password: admin123 - bcrypt hashed)
-- In production, change this immediately!
INSERT INTO public.users (email, password_hash, username, role)
VALUES (
    'admin@ctf.local',
    '$2a$10$rQZ8K.HxPx8kRxkNqQHhXeK1YxYXqKxFqL5GqZ5xqL5GqZ5xqL5Gq',
    'admin',
    'admin'
) ON CONFLICT (email) DO NOTHING;

-- Seed some sample challenges
INSERT INTO public.challenges (title, description, flag, difficulty, points, category)
VALUES 
    (
        'Welcome to CTF',
        'This is your first challenge! The flag format is CTF{...}. Here''s an easy one: What does CTF stand for? Submit the flag: CTF{capture_the_flag}',
        'CTF{capture_the_flag}',
        'easy',
        50,
        'misc'
    ),
    (
        'Base64 Basics',
        'Decode this string to find the flag: Q1RGe2Jhc2U2NF9pc19ub3RfZW5jcnlwdGlvbn0=',
        'CTF{base64_is_not_encryption}',
        'easy',
        100,
        'crypto'
    ),
    (
        'Hidden in Plain Sight',
        'Sometimes the answer is right in front of you. Check the page source for a hidden comment containing the flag.',
        'CTF{inspect_element_ftw}',
        'easy',
        75,
        'web'
    ),
    (
        'Caesar''s Secret',
        'The ancient Romans had their own encryption. Decrypt this message (shift of 13): PGS{ebg13_vf_abg_frpher}',
        'CTF{rot13_is_not_secure}',
        'medium',
        150,
        'crypto'
    ),
    (
        'SQL Injection 101',
        'A classic vulnerability. The login form at /challenge/sqli might be vulnerable. Find the admin password flag hidden in the database. Hint: Try '' OR ''1''=''1',
        'CTF{sql_injection_is_dangerous}',
        'medium',
        200,
        'web'
    ),
    (
        'Binary Puzzle',
        'Convert this binary to ASCII to reveal the flag: 01000011 01010100 01000110 01111011 01100010 01101001 01101110 01100001 01110010 01111001 01011111 01101101 01100001 01110011 01110100 01100101 01110010 01111101',
        'CTF{binary_master}',
        'medium',
        175,
        'misc'
    ),
    (
        'XSS Challenge',
        'Cross-site scripting is a common web vulnerability. The search feature doesn''t properly sanitize input. What payload would you use? Flag format: CTF{xss_payload_type}',
        'CTF{reflected_xss}',
        'hard',
        300,
        'web'
    ),
    (
        'Hash Cracking',
        'The MD5 hash 5f4dcc3b5aa765d61d8327deb882cf99 hides a common word. Wrap it in the flag format.',
        'CTF{password}',
        'hard',
        250,
        'crypto'
    )
ON CONFLICT DO NOTHING;
