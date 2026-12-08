from __future__ import annotations

import asyncio
import json
import urllib.parse
import urllib.request
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "public" / "assets" / "audio" / "voice"

ANIMALS = [
    # Farm (20)
    {"id": "dog", "nameVi": "Con Chó", "nameEn": "Dog"},
    {"id": "cat", "nameVi": "Con Mèo", "nameEn": "Cat"},
    {"id": "chicken", "nameVi": "Con Gà", "nameEn": "Chicken"},
    {"id": "duck", "nameVi": "Con Vịt", "nameEn": "Duck"},
    {"id": "cow", "nameVi": "Con Bò", "nameEn": "Cow"},
    {"id": "pig", "nameVi": "Con Heo", "nameEn": "Pig"},
    {"id": "horse", "nameVi": "Con Ngựa", "nameEn": "Horse"},
    {"id": "sheep", "nameVi": "Con Cừu", "nameEn": "Sheep"},
    {"id": "rabbit", "nameVi": "Con Thỏ", "nameEn": "Rabbit"},
    {"id": "goat", "nameVi": "Con Dê", "nameEn": "Goat"},
    {"id": "rooster", "nameVi": "Gà Trống", "nameEn": "Rooster"},
    {"id": "chick", "nameVi": "Gà Con", "nameEn": "Baby Chick"},
    {"id": "turkey", "nameVi": "Gà Tây", "nameEn": "Turkey"},
    {"id": "goose", "nameVi": "Con Ngỗng", "nameEn": "Goose"},
    {"id": "donkey", "nameVi": "Con Lừa", "nameEn": "Donkey"},
    {"id": "buffalo", "nameVi": "Con Trâu", "nameEn": "Water Buffalo"},
    {"id": "camel", "nameVi": "Lạc Đà", "nameEn": "Camel"},
    {"id": "llama", "nameVi": "Lạc Đà Alpaca", "nameEn": "Llama"},
    {"id": "hamster", "nameVi": "Chuột Hamster", "nameEn": "Hamster"},
    {"id": "mouse", "nameVi": "Chuột Nhắt", "nameEn": "Mouse"},
    # Wild (34)
    {"id": "lion", "nameVi": "Sư Tử", "nameEn": "Lion"},
    {"id": "tiger", "nameVi": "Con Hổ", "nameEn": "Tiger"},
    {"id": "elephant", "nameVi": "Con Voi", "nameEn": "Elephant"},
    {"id": "monkey", "nameVi": "Con Khỉ", "nameEn": "Monkey"},
    {"id": "panda", "nameVi": "Gấu Trúc", "nameEn": "Panda"},
    {"id": "bear", "nameVi": "Con Gấu", "nameEn": "Bear"},
    {"id": "giraffe", "nameVi": "Hươu Cao Cổ", "nameEn": "Giraffe"},
    {"id": "zebra", "nameVi": "Ngựa Vằn", "nameEn": "Zebra"},
    {"id": "fox", "nameVi": "Con Cáo", "nameEn": "Fox"},
    {"id": "wolf", "nameVi": "Chó Sói", "nameEn": "Wolf"},
    {"id": "leopard", "nameVi": "Báo Hoa Mai", "nameEn": "Leopard"},
    {"id": "cheetah", "nameVi": "Báo Săn", "nameEn": "Cheetah"},
    {"id": "gorilla", "nameVi": "Khỉ Đột", "nameEn": "Gorilla"},
    {"id": "orangutan", "nameVi": "Đười Ươi", "nameEn": "Orangutan"},
    {"id": "koala", "nameVi": "Gấu Koala", "nameEn": "Koala"},
    {"id": "polar_bear", "nameVi": "Gấu Bắc Cực", "nameEn": "Polar Bear"},
    {"id": "red_panda", "nameVi": "Gấu Trúc Đỏ", "nameEn": "Red Panda"},
    {"id": "kangaroo", "nameVi": "Chuột Túi", "nameEn": "Kangaroo"},
    {"id": "sloth", "nameVi": "Con Lười", "nameEn": "Sloth"},
    {"id": "otter", "nameVi": "Rái Cá", "nameEn": "Otter"},
    {"id": "beaver", "nameVi": "Hải Ly", "nameEn": "Beaver"},
    {"id": "raccoon", "nameVi": "Gấu Mèo", "nameEn": "Raccoon"},
    {"id": "skunk", "nameVi": "Chồn Hôi", "nameEn": "Skunk"},
    {"id": "badger", "nameVi": "Con Lửng", "nameEn": "Badger"},
    {"id": "squirrel", "nameVi": "Con Sóc", "nameEn": "Squirrel"},
    {"id": "hedgehog", "nameVi": "Con Nhím", "nameEn": "Hedgehog"},
    {"id": "deer", "nameVi": "Con Nai", "nameEn": "Deer"},
    {"id": "moose", "nameVi": "Nai Sừng Tấm", "nameEn": "Moose"},
    {"id": "rhino", "nameVi": "Tê Giác", "nameEn": "Rhino"},
    {"id": "hippo", "nameVi": "Hà Mã", "nameEn": "Hippo"},
    {"id": "boar", "nameVi": "Heo Rừng", "nameEn": "Wild Boar"},
    {"id": "crocodile", "nameVi": "Cá Sấu", "nameEn": "Crocodile"},
    {"id": "snake", "nameVi": "Con Rắn", "nameEn": "Snake"},
    {"id": "chameleon", "nameVi": "Tắc Kè Hoa", "nameEn": "Chameleon"},
    # Sky (14)
    {"id": "bird", "nameVi": "Con Chim", "nameEn": "Bird"},
    {"id": "owl", "nameVi": "Chim Cú Mèo", "nameEn": "Owl"},
    {"id": "parrot", "nameVi": "Con Vẹt", "nameEn": "Parrot"},
    {"id": "penguin", "nameVi": "Chim Cánh Cụt", "nameEn": "Penguin"},
    {"id": "eagle", "nameVi": "Đại Bàng", "nameEn": "Eagle"},
    {"id": "swan", "nameVi": "Thiên Nga", "nameEn": "Swan"},
    {"id": "flamingo", "nameVi": "Hồng Hạc", "nameEn": "Flamingo"},
    {"id": "peacock", "nameVi": "Chim Công", "nameEn": "Peacock"},
    {"id": "dove", "nameVi": "Chim Bồ Câu", "nameEn": "Dove"},
    {"id": "crow", "nameVi": "Chim Quạ", "nameEn": "Crow"},
    {"id": "bat", "nameVi": "Con Dơi", "nameEn": "Bat"},
    {"id": "toucan", "nameVi": "Chim Toucan", "nameEn": "Toucan"},
    {"id": "ostrich", "nameVi": "Đà Điểu", "nameEn": "Ostrich"},
    {"id": "woodpecker", "nameVi": "Chim Gõ Kiến", "nameEn": "Woodpecker"},
    # Water (19)
    {"id": "fish", "nameVi": "Con Cá", "nameEn": "Fish"},
    {"id": "dolphin", "nameVi": "Cá Heo", "nameEn": "Dolphin"},
    {"id": "whale", "nameVi": "Cá Voi", "nameEn": "Whale"},
    {"id": "shark", "nameVi": "Cá Mập", "nameEn": "Shark"},
    {"id": "octopus", "nameVi": "Bạch Tuộc", "nameEn": "Octopus"},
    {"id": "crab", "nameVi": "Con Cua", "nameEn": "Crab"},
    {"id": "turtle", "nameVi": "Con Rùa", "nameEn": "Turtle"},
    {"id": "frog", "nameVi": "Con Ếch", "nameEn": "Frog"},
    {"id": "blowfish", "nameVi": "Cá Nóc", "nameEn": "Blowfish"},
    {"id": "squid", "nameVi": "Con Mực", "nameEn": "Squid"},
    {"id": "shrimp", "nameVi": "Con Tôm", "nameEn": "Shrimp"},
    {"id": "lobster", "nameVi": "Tôm Hùm", "nameEn": "Lobster"},
    {"id": "seal", "nameVi": "Hải Cẩu", "nameEn": "Seal"},
    {"id": "jellyfish", "nameVi": "Con Sứa", "nameEn": "Jellyfish"},
    {"id": "oyster", "nameVi": "Con Sò", "nameEn": "Oyster"},
    {"id": "seahorse", "nameVi": "Cá Ngựa", "nameEn": "Seahorse"},
    {"id": "starfish", "nameVi": "Sao Biển", "nameEn": "Starfish"},
    {"id": "stingray", "nameVi": "Cá Đuối", "nameEn": "Stingray"},
    {"id": "walrus", "nameVi": "Hải Mã", "nameEn": "Walrus"},
    # Insect (13)
    {"id": "bee", "nameVi": "Con Ong", "nameEn": "Bee"},
    {"id": "butterfly", "nameVi": "Con Bướm", "nameEn": "Butterfly"},
    {"id": "ladybug", "nameVi": "Bọ Rùa", "nameEn": "Ladybug"},
    {"id": "ant", "nameVi": "Con Kiến", "nameEn": "Ant"},
    {"id": "snail", "nameVi": "Ốc Sên", "nameEn": "Snail"},
    {"id": "caterpillar", "nameVi": "Sâu Bướm", "nameEn": "Caterpillar"},
    {"id": "cricket", "nameVi": "Dế Mèn", "nameEn": "Cricket"},
    {"id": "beetle", "nameVi": "Bọ Cánh Cứng", "nameEn": "Beetle"},
    {"id": "spider", "nameVi": "Con Nhện", "nameEn": "Spider"},
    {"id": "scorpion", "nameVi": "Bọ Cạp", "nameEn": "Scorpion"},
    {"id": "worm", "nameVi": "Giun Đất", "nameEn": "Earthworm"},
    {"id": "dragonfly", "nameVi": "Chuồn Chuồn", "nameEn": "Dragonfly"},
    {"id": "firefly", "nameVi": "Đom Đóm", "nameEn": "Firefly"},
]

COLORS = [
    {"id": "red", "nameVi": "Màu Đỏ", "nameEn": "Red", "objectVi": "Quả Táo Đỏ", "objectEn": "Red Apple"},
    {"id": "yellow", "nameVi": "Màu Vàng", "nameEn": "Yellow", "objectVi": "Quả Chuối Vàng", "objectEn": "Yellow Banana"},
    {"id": "blue", "nameVi": "Màu Xanh Dương", "nameEn": "Blue", "objectVi": "Quả Việt Quất", "objectEn": "Blueberry"},
    {"id": "green", "nameVi": "Màu Xanh Lá", "nameEn": "Green", "objectVi": "Chiếc Lá Xanh", "objectEn": "Green Leaf"},
    {"id": "orange", "nameVi": "Màu Cam", "nameEn": "Orange", "objectVi": "Quả Cam", "objectEn": "Orange Fruit"},
    {"id": "purple", "nameVi": "Màu Tím", "nameEn": "Purple", "objectVi": "Chùm Nho Tím", "objectEn": "Purple Grapes"},
    {"id": "pink", "nameVi": "Màu Hồng", "nameEn": "Pink", "objectVi": "Bông Hoa Hồng", "objectEn": "Pink Flower"},
    {"id": "brown", "nameVi": "Màu Nâu", "nameEn": "Brown", "objectVi": "Gấu Bông Nâu", "objectEn": "Brown Teddy"},
]

NUMBERS = [
    {"n": 1, "vi": "Số Một", "en": "One"},
    {"n": 2, "vi": "Số Hai", "en": "Two"},
    {"n": 3, "vi": "Số Ba", "en": "Three"},
    {"n": 4, "vi": "Số Bốn", "en": "Four"},
    {"n": 5, "vi": "Số Năm", "en": "Five"},
    {"n": 6, "vi": "Số Sáu", "en": "Six"},
    {"n": 7, "vi": "Số Bảy", "en": "Seven"},
    {"n": 8, "vi": "Số Tám", "en": "Eight"},
    {"n": 9, "vi": "Số Chín", "en": "Nine"},
    {"n": 10, "vi": "Số Mười", "en": "Ten"},
]

SHAPES = [
    {"id": "circle", "nameVi": "Hình Tròn", "nameEn": "Circle"},
    {"id": "square", "nameVi": "Hình Vuông", "nameEn": "Square"},
    {"id": "triangle", "nameVi": "Hình Tam Giác", "nameEn": "Triangle"},
    {"id": "rectangle", "nameVi": "Hình Chữ Nhật", "nameEn": "Rectangle"},
    {"id": "star", "nameVi": "Hình Ngôi Sao", "nameEn": "Star"},
    {"id": "heart", "nameVi": "Hình Trái Tim", "nameEn": "Heart"},
    {"id": "diamond", "nameVi": "Hình Thoi", "nameEn": "Diamond"},
    {"id": "oval", "nameVi": "Hình Bầu Dục", "nameEn": "Oval"},
]

EXTRA_PROMPTS = [
    # Habitats (5)
    {"key": "prompt_habitat_farm", "vi": "Đố bé, bạn thú nào sống ở Nông Trại nhỉ?", "en": "Which animal lives on the Farm?"},
    {"key": "prompt_habitat_wild", "vi": "Đố bé, bạn thú nào sống ở Rừng Xanh nhỉ?", "en": "Which animal lives in the Wild Forest?"},
    {"key": "prompt_habitat_water", "vi": "Đố bé, bạn nào sống ở Dưới Biển nhỉ?", "en": "Which animal lives in the Ocean?"},
    {"key": "prompt_habitat_sky", "vi": "Đố bé, bạn nào bay lượn trên Bầu Trời nhỉ?", "en": "Which bird lives in the Sky?"},
    {"key": "prompt_habitat_insect", "vi": "Đố bé, bạn côn trùng nào sống trong Vườn Hoa nhỉ?", "en": "Which little bug lives in the Garden?"},
    # Foods (8)
    {"key": "prompt_food_bone", "vi": "Bạn thú nào rất thích gặm khúc xương nhỉ?", "en": "Which animal loves chewing a bone?"},
    {"key": "prompt_food_carrot", "vi": "Bạn thú nào thích ăn củ cà rốt giòn ngọt nhỉ?", "en": "Which animal loves crunchy carrots?"},
    {"key": "prompt_food_banana", "vi": "Bạn thú nào thích ăn quả chuối vàng thơm nhỉ?", "en": "Which animal loves yummy bananas?"},
    {"key": "prompt_food_bamboo", "vi": "Bạn thú nào thích gặm lá tre trúc xanh nhỉ?", "en": "Which animal loves eating bamboo?"},
    {"key": "prompt_food_honey", "vi": "Bạn nào thích mật hoa ngọt lịm nhỉ?", "en": "Which animal loves sweet honey?"},
    {"key": "prompt_food_grass", "vi": "Bạn thú nào thích ăn cỏ non xanh mướt nhỉ?", "en": "Which animal loves eating fresh green grass?"},
    {"key": "prompt_food_fish", "vi": "Bạn nào thích ăn cá tươi ngon nhỉ?", "en": "Which animal loves eating fresh fish?"},
    {"key": "prompt_food_seed", "vi": "Bạn nào thích mổ hạt thóc và hạt ngũ cốc nhỉ?", "en": "Which animal loves pecking seeds and grains?"},
    # Trait riddles (20)
    {"key": "prompt_trait_neck", "vi": "Bạn thú nào có cái cổ thật dài vươn tới ngọn cây?", "en": "Which animal has a super long neck?"},
    {"key": "prompt_trait_trunk", "vi": "Bạn thú nào có cái vòi dài phun nước rất vui?", "en": "Which animal has a long trunk to spray water?"},
    {"key": "prompt_trait_stripes", "vi": "Bạn thú nào mặc áo sọc đen trắng thật nổi bật?", "en": "Which animal has black and white stripes?"},
    {"key": "prompt_trait_mane", "vi": "Bạn nào có bờm lớn là chúa tể rừng xanh?", "en": "Which animal has a big mane as king of the jungle?"},
    {"key": "prompt_trait_pouch", "vi": "Bạn nào có chiếc túi trước bụng và nhảy lò cò?", "en": "Which animal has a pouch and hops high?"},
    {"key": "prompt_trait_eight_arms", "vi": "Bạn biển nào có tám cái xúc tu mềm mại?", "en": "Which ocean animal has eight wiggly arms?"},
    {"key": "prompt_trait_pink_bird", "vi": "Bạn chim nào có bộ lông màu hồng đứng một chân?", "en": "Which pink bird stands on one leg?"},
    {"key": "prompt_trait_fan_tail", "vi": "Bạn chim nào xòe đuôi rực rỡ như chiếc quạt?", "en": "Which bird spreads a colorful fan tail?"},
    {"key": "prompt_trait_spines", "vi": "Bạn nhỏ nào có bộ lông gai tròn xoe trên lưng?", "en": "Which little animal has spiky quills on its back?"},
    {"key": "prompt_trait_hump", "vi": "Bạn nào có chiếc bướu trên lưng đi trên sa mạc?", "en": "Which animal has a hump and walks in the desert?"},
    {"key": "prompt_trait_slow", "vi": "Bạn nào treo mình bò thật chậm trên cành cây?", "en": "Which sleepy animal moves very slowly in trees?"},
    {"key": "prompt_trait_color_change", "vi": "Bạn nào có tài đổi màu da giống màu lá cây?", "en": "Which lizard can change its skin color?"},
    {"key": "prompt_trait_glow", "vi": "Bạn côn trùng nào có chiếc đuôi phát sáng ban đêm?", "en": "Which bug glows brightly at night?"},
    {"key": "prompt_trait_tusks", "vi": "Bạn biển nào có hai chiếc ngà trắng dài ở vùng băng?", "en": "Which sea animal has two long white tusks?"},
    {"key": "prompt_trait_woodpecker", "vi": "Bạn chim nào gõ mỏ cốc cốc vào thân cây?", "en": "Which bird taps on tree trunks with its beak?"},
    {"key": "prompt_trait_pincers", "vi": "Bạn biển nào có hai chiếc càng kẹp đi ngang?", "en": "Which sea animal walks sideways with two claws?"},
    {"key": "prompt_trait_web", "vi": "Bạn nhỏ nào biết giăng tơ tạo thành mạng tròn?", "en": "Which little critter spins a silky web?"},
    {"key": "prompt_trait_big_beak", "vi": "Bạn chim rừng nào có chiếc mỏ cam vàng siêu lớn?", "en": "Which tropical bird has a giant bright orange beak?"},
    {"key": "prompt_trait_arctic_bear", "vi": "Bạn gấu nào có bộ lông trắng muốt sống ở Bắc Cực?", "en": "Which white bear lives on the icy Arctic snow?"},
    {"key": "prompt_trait_bamboo_bear", "vi": "Bạn gấu nào có bộ lông đen trắng rất thích ăn tre trúc?", "en": "Which black and white bear loves bamboo?"},
    # Animal card match (1)
    {"key": "prompt_match_animal", "vi": "Bé hãy tìm bạn thú giống với hình mẫu ở trên nhé!", "en": "Find the animal that matches the picture on top!"},
    # Shape generic prompts (4)
    {"key": "prompt_shape_multi", "vi": "Bé kéo các khối hình thả vào đúng khuôn trống nhé!", "en": "Drag each shape block into its matching slot!"},
    {"key": "prompt_shape_size", "vi": "Bé kéo khối hình To và Nhỏ thả vào đúng khuôn nhé!", "en": "Match the big and small shapes to their slots!"},
    {"key": "prompt_shape_color", "vi": "Bé kéo khối hình vào khuôn cùng hình và cùng màu nhé!", "en": "Drag each shape to the matching shape and color!"},
    {"key": "win_shape_multi", "vi": "Tuyệt vời! Bé xếp đúng hết các khối hình rồi!", "en": "Wonderful! You matched all the shapes!"},
    # Blueprint prompts & wins (16)
    {"key": "prompt_build_house", "vi": "Bé kéo các khối hình để xây Ngôi Nhà Nhỏ nhé!", "en": "Drag the shapes to build the Little House!"},
    {"key": "win_build_house", "vi": "Hoan hô! Ngôi Nhà Nhỏ đẹp quá!", "en": "Hooray! What a lovely Little House!"},
    {"key": "prompt_build_tree", "vi": "Bé kéo các khối hình để ghép Cây Thông Xinh nhé!", "en": "Drag the shapes to build the Pine Tree!"},
    {"key": "win_build_tree", "vi": "Hoan hô! Cây Thông Xinh rực rỡ quá!", "en": "Hooray! A sparkling Pine Tree!"},
    {"key": "prompt_build_train", "vi": "Bé kéo các khối hình để lắp Đoàn Tàu Hỏa nhé!", "en": "Drag the shapes to assemble the Toy Train!"},
    {"key": "win_build_train", "vi": "Hoan hô! Đoàn Tàu Hỏa xình xịch chạy rồi!", "en": "Hooray! The Toy Train is ready to roll!"},
    {"key": "prompt_build_sailboat", "vi": "Bé kéo các khối hình để ghép Thuyền Buồm nhé!", "en": "Drag the shapes to build the Sailboat!"},
    {"key": "win_build_sailboat", "vi": "Hoan hô! Thuyền Buồm ra khơi thật đẹp!", "en": "Hooray! The Sailboat is sailing away!"},
    {"key": "prompt_build_rocket", "vi": "Bé kéo các khối hình chế tạo Tên Lửa Vũ Trụ nhé!", "en": "Drag the shapes to build the Space Rocket!"},
    {"key": "win_build_rocket", "vi": "Hoan hô! Tên Lửa Vũ Trụ bay lên cao rồi!", "en": "Hooray! Blast off Space Rocket!"},
    {"key": "prompt_build_robot", "vi": "Bé kéo các khối hình lắp ghép Bạn Robot nhé!", "en": "Drag the shapes to assemble the Friendly Robot!"},
    {"key": "win_build_robot", "vi": "Hoan hô! Bạn Robot chào bé rồi kìa!", "en": "Hooray! Friendly Robot says hello!"},
    {"key": "prompt_build_icecream", "vi": "Bé kéo các khối hình tạo thành Cây Kem Mát Lạnh nhé!", "en": "Drag the shapes to make a Sweet Ice Cream!"},
    {"key": "win_build_icecream", "vi": "Hoan hô! Cây Kem Mát Lạnh ngon tuyệt!", "en": "Hooray! Yummy Sweet Ice Cream!"},
    {"key": "prompt_build_castle", "vi": "Bé kéo các khối hình xây Lâu Đài Cổ Tích nhé!", "en": "Drag the shapes to build the Fairy Castle!"},
    {"key": "win_build_castle", "vi": "Hoan hô! Lâu Đài Cổ Tích thật lung linh!", "en": "Hooray! What a magical Fairy Castle!"},
]


def build_phrases():
    phrases = [
        {
            "key": "welcome",
            "vi": "Chào mừng bé đến với Đảo Nhí Phiêu Lưu!",
            "en": "Welcome to Kid Adventure Island!",
        },
        {
            "key": "victory",
            "vi": "Hoan hô! Bé giỏi quá! Bé đã hoàn thành màn chơi rồi!",
            "en": "Hooray! Awesome job! You finished the level!",
        },
        {
            "key": "prompt_sound_quiz",
            "vi": "Bé lắng nghe nhé! Tiếng kêu này là của con vật nào nhỉ?",
            "en": "Listen closely! Which animal makes this sound?",
        },
        {
            "key": "prompt_shadow",
            "vi": "Đố bé biết, chiếc bóng này là của con vật nào nhỉ?",
            "en": "Can you guess whose shadow this is?",
        },
    ]

    for a in ANIMALS:
        phrases.append({"key": f"card_animal_{a['id']}", "vi": a["nameVi"], "en": a["nameEn"]})
        phrases.append({
            "key": f"find_animal_{a['id']}",
            "vi": f"Bé ơi, {a['nameVi']} ở đâu nhỉ?",
            "en": f"Where is the {a['nameEn']}?",
        })
        phrases.append({
            "key": f"win_animal_{a['id']}",
            "vi": f"Đúng rồi! Đây là {a['nameVi']}!",
            "en": f"That is right! It is a {a['nameEn']}!",
        })

    for c in COLORS:
        phrases.append({
            "key": f"card_color_{c['id']}",
            "vi": f"{c['nameVi']}. {c['objectVi']}!",
            "en": f"{c['nameEn']}. {c['objectEn']}!",
        })
        phrases.append({
            "key": f"find_color_{c['id']}",
            "vi": f"Bé hãy chạm vào {c['nameVi']} nhé!",
            "en": f"Tap the color {c['nameEn']}!",
        })
        phrases.append({
            "key": f"balloon_color_{c['id']}",
            "vi": f"Bé chạm nổ quả bóng {c['nameVi']} nào!",
            "en": f"Pop the {c['nameEn']} balloon!",
        })
        phrases.append({
            "key": f"object_color_{c['id']}",
            "vi": f"Đố bé, hình nào có {c['nameVi']} nhỉ?",
            "en": f"Which one is {c['nameEn']}?",
        })
        phrases.append({
            "key": f"win_color_{c['id']}",
            "vi": f"Tuyệt vời! {c['nameVi']}!",
            "en": f"Wonderful! {c['nameEn']}!",
        })

    for num in NUMBERS:
        n = num["n"]
        phrases.append({"key": f"card_num_{n}", "vi": num["vi"], "en": f"Number {num['en']}"})
        phrases.append({
            "key": f"find_num_{n}",
            "vi": f"Bé ơi, đâu là {num['vi']} nhỉ?",
            "en": f"Can you find Number {num['en']}?",
        })
        phrases.append({
            "key": f"balloon_num_{n}",
            "vi": f"Bé chạm vào quả bóng {num['vi']} nào!",
            "en": f"Pop the balloon with Number {num['en']}!",
        })
        phrases.append({
            "key": f"match_num_{n}",
            "vi": f"Bé tìm chữ số giống với {num['vi']} ở trên nhé!",
            "en": f"Find the card that matches Number {num['en']}!",
        })
        phrases.append({
            "key": f"win_num_{n}",
            "vi": f"Giỏi quá! Đây là {num['vi']}!",
            "en": f"Great job! Number {num['en']}!",
        })

    for sh in SHAPES:
        phrases.append({"key": f"card_shape_{sh['id']}", "vi": sh["nameVi"], "en": sh["nameEn"]})
        phrases.append({
            "key": f"drag_shape_{sh['id']}",
            "vi": f"Bé hãy kéo {sh['nameVi']} thả vào đúng khuôn nhé!",
            "en": f"Drag the {sh['nameEn']} into its matching slot!",
        })
        phrases.append({
            "key": f"win_shape_{sh['id']}",
            "vi": f"Giỏi quá! Đúng là {sh['nameVi']} rồi!",
            "en": f"Awesome! That is a {sh['nameEn']}!",
        })

    phrases.extend(EXTRA_PROMPTS)
    return phrases


def download_gtts_sync(text: str, lang: str, out_file: Path) -> int:
    url = (
        f"https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob"
        f"&tl={lang}&q={urllib.parse.quote(text)}"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = resp.read()
    if len(data) < 400:
        raise RuntimeError("GTTS buffer too small")
    out_file.write_bytes(data)
    return len(data)


SOUTHERN_EDGE_HEADER = "fff364c4"
FRAME_BYTES = 144  # 24kHz 48kbps MPEG-2 Layer 3 = 144 bytes per 24ms frame
TICKS_PER_FRAME = 240_000  # 24ms in 100ns ticks


def normalize_match(s: str) -> str:
    return "".join(ch.lower() for ch in s if ch.isalnum())


def ensure_punct(s: str) -> str:
    s = s.strip()
    return s if s and s[-1] in ".!?" else s + "."


async def synth_single(p: dict, lang: str) -> int:
    out_file = VOICE_DIR / lang / f"{p['key']}.mp3"
    voice = "vi-VN-HoaiMyNeural" if lang == "vi" else "en-US-AnaNeural"
    rate = "-10%" if lang == "vi" else "-6%"
    pitch = "+4Hz" if lang == "vi" else "+2Hz"

    for attempt in range(6):
        try:
            comm = edge_tts.Communicate(
                text=p[lang],
                voice=voice,
                rate=rate,
                pitch=pitch,
            )
            await asyncio.wait_for(comm.save(str(out_file)), timeout=16.0)
            if out_file.exists() and out_file.stat().st_size > 400:
                if lang == "en" or out_file.read_bytes()[:4].hex() == SOUTHERN_EDGE_HEADER:
                    return out_file.stat().st_size
        except Exception as err:
            print(f"      single retry {attempt + 1} ({lang}/{p['key']}): {type(err).__name__}", flush=True)
        await asyncio.sleep(1.2 + attempt * 0.8)

    if lang == "en":
        return await asyncio.to_thread(download_gtts_sync, p["en"], "en", out_file)

    raise RuntimeError(f"Failed Southern vi-VN-HoaiMyNeural for {p['key']}")


async def synth_batch(batch: list[dict], lang: str) -> int:
    voice = "vi-VN-HoaiMyNeural" if lang == "vi" else "en-US-AnaNeural"
    rate = "-10%" if lang == "vi" else "-6%"
    pitch = "+4Hz" if lang == "vi" else "+2Hz"
    joined_text = "\n\n".join(ensure_punct(p[lang]) for p in batch)
    audio = bytearray()
    boundaries: list[dict] = []

    for attempt in range(4):
        audio.clear()
        boundaries.clear()
        try:
            comm = edge_tts.Communicate(
                text=joined_text,
                voice=voice,
                rate=rate,
                pitch=pitch,
                boundary="SentenceBoundary",
            )

            async def _collect():
                async for ch in comm.stream():
                    if ch["type"] == "audio":
                        audio.extend(ch["data"])
                    elif ch["type"] == "SentenceBoundary":
                        boundaries.append(ch)

            await asyncio.wait_for(_collect(), timeout=24.0)
            valid_header = lang == "en" or audio[:4].hex() == SOUTHERN_EDGE_HEADER
            if len(audio) > 500 and valid_header and boundaries:
                break
        except Exception as err:
            print(f"   {lang} batch retry {attempt + 1}: {type(err).__name__}", flush=True)
            await asyncio.sleep(1.5 * (attempt + 1))

    if audio and boundaries and (lang == "en" or audio[:4].hex() == SOUTHERN_EDGE_HEADER):
        try:
            total_frames = len(audio) // FRAME_BYTES
            b_idx = 0
            phrase_spans: list[tuple[dict, int, int]] = []
            for p in batch:
                target_norm = normalize_match(p[lang])
                acc = ""
                start_off = None
                end_off = None
                while b_idx < len(boundaries):
                    b = boundaries[b_idx]
                    if start_off is None:
                        start_off = b["offset"]
                    end_off = b["offset"] + b["duration"]
                    acc += normalize_match(b["text"])
                    b_idx += 1
                    if len(acc) >= len(target_norm):
                        break
                if start_off is None or end_off is None:
                    raise RuntimeError(f"Could not align boundary for {p['key']}")
                phrase_spans.append((p, start_off, end_off))

            total_written = 0
            for idx, (p, start_off, end_off) in enumerate(phrase_spans):
                prev_end = phrase_spans[idx - 1][2] if idx > 0 else 0
                next_start = (
                    phrase_spans[idx + 1][1]
                    if idx + 1 < len(phrase_spans)
                    else (total_frames * TICKS_PER_FRAME)
                )

                pad_start = max(prev_end, start_off - 400_000)
                pad_end = min(next_start, end_off + 1_400_000)

                f_start = max(0, min(total_frames - 1, int(pad_start // TICKS_PER_FRAME)))
                f_end = max(
                    f_start + 1,
                    min(total_frames, int((pad_end + TICKS_PER_FRAME - 1) // TICKS_PER_FRAME)),
                )

                clip = bytes(audio[f_start * FRAME_BYTES : f_end * FRAME_BYTES])
                if len(clip) <= 400 or (lang == "vi" and clip[:4].hex() != SOUTHERN_EDGE_HEADER):
                    raise RuntimeError(f"Invalid slice header for {p['key']}")
                out_file = VOICE_DIR / lang / f"{p['key']}.mp3"
                out_file.write_bytes(clip)
                total_written += len(clip)
            return total_written
        except Exception as err:
            print(f"   {lang} batch align fallback -> single ({err})", flush=True)

    total_written = 0
    for p in batch:
        total_written += await synth_single(p, lang)
        await asyncio.sleep(0.35)
    return total_written


async def generate_language(phrases: list[dict], lang: str, batch_size: int = 6, concurrency: int = 2):
    missing = []
    cached = 0
    for p in phrases:
        f = VOICE_DIR / lang / f"{p['key']}.mp3"
        valid = f.exists() and f.stat().st_size > 400
        if valid and lang == "vi":
            valid = f.read_bytes()[:4].hex() == SOUTHERN_EDGE_HEADER
        if valid:
            cached += 1
        else:
            f.unlink(missing_ok=True)
            missing.append(p)

    print(
        f"[{lang.upper()}] cached={cached}/{len(phrases)}, generating {len(missing)} missing clips...",
        flush=True,
    )
    if not missing:
        return

    batches = [missing[i : i + batch_size] for i in range(0, len(missing), batch_size)]
    sem = asyncio.Semaphore(concurrency)

    async def run_one(idx: int, chunk: list[dict]):
        async with sem:
            written = await synth_batch(chunk, lang)
            print(
                f"   [{lang.upper()}] Batch {idx + 1}/{len(batches)}: {len(chunk)} clips ({written / 1024:.1f} KB)",
                flush=True,
            )
            await asyncio.sleep(0.6)

    await asyncio.gather(*(run_one(i, c) for i, c in enumerate(batches)))


async def main():
    (VOICE_DIR / "vi").mkdir(parents=True, exist_ok=True)
    (VOICE_DIR / "en").mkdir(parents=True, exist_ok=True)

    phrases = build_phrases()
    expected_keys = {p["key"] for p in phrases}

    # Remove stale clips not in phrase list
    for lang in ("vi", "en"):
        for f in (VOICE_DIR / lang).glob("*.mp3"):
            if f.stem not in expected_keys:
                f.unlink(missing_ok=True)

    await generate_language(phrases, "vi", batch_size=6, concurrency=2)
    await generate_language(phrases, "en", batch_size=6, concurrency=3)

    # Strict audit: verify 100% of VI files are Southern vi-VN-HoaiMyNeural (fff364c4)
    vi_files = list((VOICE_DIR / "vi").glob("*.mp3"))
    en_files = list((VOICE_DIR / "en").glob("*.mp3"))
    non_southern = [
        f.name
        for f in vi_files
        if f.stat().st_size <= 400 or f.read_bytes()[:4].hex() != SOUTHERN_EDGE_HEADER
    ]
    if non_southern or len(vi_files) != len(phrases) or len(en_files) != len(phrases):
        raise RuntimeError(
            f"Audit failed: vi={len(vi_files)}/{len(phrases)}, en={len(en_files)}/{len(phrases)}, non_southern={non_southern[:10]}"
        )

    total_kb = sum(f.stat().st_size for f in vi_files) / 1024
    total_en_kb = sum(f.stat().st_size for f in en_files) / 1024

    manifest = {
        "version": 3,
        "voices": {"vi": "vi-VN-HoaiMyNeural (Southern)", "en": "en-US-AnaNeural"},
        "keys": [p["key"] for p in phrases],
    }
    (VOICE_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(
        f"Done! Verified {len(vi_files)}/{len(phrases)} VI clips (100% Southern vi-VN-HoaiMyNeural) + "
        f"{len(en_files)}/{len(phrases)} EN clips ({total_kb:.1f} KB VI + {total_en_kb:.1f} KB EN).",
        flush=True,
    )


if __name__ == "__main__":
    asyncio.run(main())
