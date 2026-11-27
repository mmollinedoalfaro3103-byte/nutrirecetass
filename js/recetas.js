/* ==========================================
   NUTRIRECETAS - BASE DE DATOS
   21 recetas distribuidas por categoría
========================================== */

const recetas = [

{
  id: 1,
  nombre: "Pacumuto de pollo con verduras",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/pacumuto.jfif",
  tiempo: "35 minutos",
  calorias: 360,
  proteinas: 34,
  carbohidratos: 24,
  grasas: 13,
  fibra: 4,
  ingredientes: [
    "250 g de pechuga de pollo sin piel",
    "100 g de pimentón",
    "100 g de cebolla",
    "150 g de tomate",
    "100 g de zapallito",
    "10 ml de aceite vegetal",
    "2 g de sal",
    "1 g de pimienta",
    "2 g de ajo picado",
    "2 palitos para brochetas"
  ],
  preparacion: [
    "Cortar el pollo en cubos medianos y condimentar con ajo, pimienta y sal.",
    "Lavar y cortar el pimentón, la cebolla, el tomate y el zapallito.",
    "Armar las brochetas alternando el pollo con las verduras.",
    "Calentar una plancha con el aceite y cocinar las brochetas, girándolas para dorarlas por todos sus lados.",
    "Comprobar que el pollo esté completamente cocido antes de servir."
  ],
  nutricionTipo: "estimada",
  nutricionVerificada: false
},
{
  id: 2,
  nombre: "Locro carretero ligero",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/locrocarretero.jfif",
  tiempo: "50 minutos",
  calorias: 390,
  proteinas: 27,
  carbohidratos: 43,
  grasas: 12,
  fibra: 6,
  ingredientes: [
    "200 g de carne de res magra",
    "100 g de arroz crudo",
    "150 g de yuca",
    "100 g de zapallo",
    "80 g de cebolla",
    "100 g de tomate",
    "1 litro de agua",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de comino"
  ],
  preparacion: [
    "Cortar la carne en trozos pequeños y picar las verduras.",
    "Calentar el aceite en una olla y sofreír la cebolla, el tomate y el ajo.",
    "Agregar la carne y el agua. Cocinar hasta que comience a ablandarse.",
    "Incorporar la yuca y el zapallo cortados en cubos.",
    "Añadir el arroz, el comino y la sal. Cocinar hasta que todos los ingredientes estén tiernos.",
    "Servir caliente, distribuyendo la carne y las verduras entre las dos porciones."
  ]
},
{
  id: 3,
  nombre: "Sopa de maní con verduras",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/sopademani.jfif",
  tiempo: "45 minutos",
  calorias: 350,
  proteinas: 17,
  carbohidratos: 37,
  grasas: 16,
  fibra: 7,
  ingredientes: [
    "60 g de maní natural sin sal",
    "150 g de carne de res magra",
    "150 g de papa",
    "100 g de zanahoria",
    "80 g de arvejas",
    "60 g de cebolla",
    "1 litro de agua",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de comino"
  ],
  preparacion: [
    "Remojar el maní durante 10 minutos y licuarlo con un poco de agua hasta obtener una pasta.",
    "Cortar la carne y las verduras en trozos pequeños.",
    "Sofreír la cebolla y el ajo con el aceite.",
    "Agregar la carne, el agua y el comino. Cocinar hasta que la carne esté tierna.",
    "Incorporar la papa, la zanahoria y las arvejas.",
    "Añadir el maní licuado y cocinar a fuego bajo, removiendo para evitar que se pegue.",
    "Agregar sal moderadamente y servir caliente."
  ]
},
{
  id: 4,
  nombre: "Cuñapé con huevo revuelto",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "Deportista",
  imagen: "imagenes/cunapehuevo.png",
  tiempo: "25 minutos",
  calorias: 390,
  proteinas: 19,
  carbohidratos: 39,
  grasas: 18,
  fibra: 2,
  ingredientes: [
    "100 g de almidón de yuca",
    "100 g de queso fresco",
    "1 huevo",
    "30 ml de leche",
    "2 huevos adicionales",
    "5 ml de aceite",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar el almidón de yuca con el queso fresco desmenuzado.",
    "Agregar un huevo y la leche poco a poco hasta formar una masa suave.",
    "Dividir la masa en pequeñas porciones y formar roscas o bolitas.",
    "Colocar en una bandeja y hornear a 180 °C durante 15 a 20 minutos.",
    "Batir los dos huevos restantes y cocinarlos en una sartén con el aceite.",
    "Servir el cuñapé acompañado de los huevos revueltos."
  ]
},
{
  id: 5,
  nombre: "Sonso de yuca al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/sonso.jfif",
  tiempo: "35 minutos",
  calorias: 340,
  proteinas: 13,
  carbohidratos: 48,
  grasas: 11,
  fibra: 3,
  ingredientes: [
    "300 g de yuca pelada",
    "100 g de queso fresco",
    "30 ml de leche",
    "5 ml de aceite",
    "1 g de sal"
  ],
  preparacion: [
    "Pelar la yuca, retirar la fibra central y cortarla en trozos.",
    "Cocinar en agua hasta que esté blanda.",
    "Escurrir y aplastar la yuca hasta formar un puré.",
    "Agregar el queso desmenuzado, la leche y la sal.",
    "Formar dos porciones y colocarlas en una bandeja ligeramente aceitada.",
    "Hornear a 200 °C hasta que estén doradas."
  ]
},
{
  id: 6,
  nombre: "Mazamorra de maíz con leche y canela",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/mazamorra.jfif",
  tiempo: "30 minutos",
  calorias: 290,
  proteinas: 10,
  carbohidratos: 49,
  grasas: 6,
  fibra: 4,
  ingredientes: [
    "100 g de harina de maíz",
    "400 ml de leche semidescremada",
    "200 ml de agua",
    "15 g de azúcar",
    "1 g de canela molida",
    "1 trozo pequeño de canela en rama"
  ],
  preparacion: [
    "Disolver la harina de maíz en 150 ml de agua fría.",
    "Calentar la leche con el resto del agua y la canela en rama.",
    "Agregar la harina disuelta poco a poco, removiendo constantemente.",
    "Cocinar a fuego bajo hasta que espese.",
    "Añadir el azúcar y la canela molida.",
    "Retirar la rama de canela y servir tibia."
  ]
},
{
  id: 7,
  nombre: "Pacú a la plancha con ensalada",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/pacu.jfif",
  tiempo: "25 minutos",
  calorias: 340,
  proteinas: 32,
  carbohidratos: 16,
  grasas: 17,
  fibra: 5,
  ingredientes: [
    "300 g de filete de pacú",
    "150 g de tomate",
    "100 g de lechuga",
    "100 g de pepino",
    "30 g de cebolla morada",
    "10 ml de jugo de limón",
    "10 ml de aceite",
    "2 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Lavar y secar los filetes de pacú.",
    "Condimentar con limón, pimienta y una parte de la sal.",
    "Calentar una plancha con la mitad del aceite.",
    "Cocinar el pescado por ambos lados hasta que esté completamente cocido.",
    "Lavar y cortar la lechuga, el tomate, el pepino y la cebolla.",
    "Aliñar la ensalada con el aceite restante y servir junto al pescado."
  ]
},
{
  id: 8,
  nombre: "Refresco natural de tamarindo",
  categoria: "Bebida",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/tamarindo.jfif",
  tiempo: "15 minutos",
  calorias: 75,
  proteinas: 1,
  carbohidratos: 18,
  grasas: 0,
  fibra: 1,
  ingredientes: [
    "50 g de pulpa de tamarindo",
    "500 ml de agua",
    "10 g de azúcar",
    "100 g de hielo"
  ],
  preparacion: [
    "Colocar la pulpa de tamarindo en un recipiente con 200 ml de agua tibia.",
    "Dejar reposar durante 10 minutos y deshacer la pulpa con una cuchara.",
    "Pasar por un colador para retirar las semillas y fibras.",
    "Agregar el resto del agua y el azúcar.",
    "Mezclar hasta disolver y servir con hielo."
  ]
},
{
  id: 9,
  nombre: "Locro de zapallo con queso",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/zapallo.jfif",
  tiempo: "35 minutos",
  calorias: 280,
  proteinas: 12,
  carbohidratos: 38,
  grasas: 10,
  fibra: 6,
  ingredientes: [
    "350 g de zapallo",
    "150 g de papa",
    "80 g de queso fresco",
    "80 g de cebolla",
    "100 g de tomate",
    "50 g de arvejas",
    "500 ml de agua",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal"
  ],
  preparacion: [
    "Cortar el zapallo y la papa en cubos.",
    "Picar la cebolla, el tomate y el ajo.",
    "Sofreír la cebolla y el ajo con el aceite.",
    "Agregar el tomate, el agua, el zapallo y la papa.",
    "Cocinar hasta que las verduras estén blandas.",
    "Incorporar las arvejas y cocinar unos minutos más.",
    "Añadir el queso fresco desmenuzado y servir caliente."
  ]
},
{
  id: 10,
  nombre: "Somó tradicional con poca azúcar",
  categoria: "Bebida",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/somo.jfif",
  tiempo: "60 minutos",
  calorias: 145,
  proteinas: 4,
  carbohidratos: 31,
  grasas: 1,
  fibra: 3,
  ingredientes: [
    "100 g de maíz frangollo",
    "1 litro de agua",
    "15 g de azúcar",
    "1 rama de canela",
    "2 clavos de olor"
  ],
  preparacion: [
    "Lavar el maíz frangollo con abundante agua.",
    "Colocarlo en una olla con el litro de agua, la canela y los clavos de olor.",
    "Cocinar a fuego medio durante aproximadamente 45 a 50 minutos, hasta que el maíz esté blando.",
    "Agregar el azúcar y mezclar.",
    "Retirar la canela y los clavos.",
    "Dejar enfriar y servir con parte del maíz en cada vaso."
  ]
},
{
  id: 11,
  nombre: "Masaco de plátano con queso",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/masaco.jfif",
  tiempo: "25 minutos",
  calorias: 330,
  proteinas: 10,
  carbohidratos: 49,
  grasas: 11,
  fibra: 4,
  ingredientes: [
    "300 g de plátano verde pelado",
    "80 g de queso fresco",
    "5 ml de aceite",
    "1 g de sal",
    "500 ml de agua"
  ],
  preparacion: [
    "Pelar los plátanos y cortarlos en trozos.",
    "Cocinarlos en agua hasta que estén blandos.",
    "Escurrir y aplastar los plátanos mientras todavía estén calientes.",
    "Agregar el queso desmenuzado y la sal.",
    "Mezclar hasta obtener una preparación uniforme.",
    "Servir en dos porciones."
  ]
},
{
  id: 12,
  nombre: "Revuelto de joco con huevo",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/zapallo.jpg",
  tiempo: "20 minutos",
  calorias: 260,
  proteinas: 16,
  carbohidratos: 21,
  grasas: 12,
  fibra: 4,
  ingredientes: [
    "250 g de joco o zapallo tierno",
    "3 huevos",
    "60 g de cebolla",
    "100 g de tomate",
    "5 ml de aceite",
    "2 g de ajo",
    "1 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Lavar y cortar el joco en cubos pequeños.",
    "Picar la cebolla, el tomate y el ajo.",
    "Calentar el aceite y sofreír la cebolla con el ajo.",
    "Agregar el joco y el tomate. Cocinar hasta que el joco esté tierno.",
    "Batir los huevos con la sal y la pimienta.",
    "Incorporar los huevos y revolver hasta que estén cocidos.",
    "Servir caliente."
  ]
},
{
  id: 13,
  nombre: "Majadito de pollo saludable",
  categoria: "Almuerzo",
  origen: "Boliviana",
  nutricion: "General",
  imagen: "imagenes/majadito.jfif",
  tiempo: "40 minutos",
  calorias: 390, proteinas: 30, carbohidratos: 46, grasas: 10, fibra: 4,
  ingredientes: [
    "300 g de pechuga de pollo sin piel",
    "2 tazas de arroz cocido (320 g)",
    "2 tomates medianos (240 g)",
    "1 cebolla mediana (100 g)",
    "1 zanahoria mediana rallada (100 g)",
    "2 cucharaditas de aceite (10 ml)",
    "1 cucharadita de achiote (5 g)",
    "2 dientes de ajo (6 g)",
    "Sal moderada al gusto"
  ],
  preparacion: [
    "Cocinar el pollo en agua con ajo y una pizca de sal.",
    "Desmenuzar el pollo y reservar un poco del caldo.",
    "Preparar un ahogado con cebolla, tomate, zanahoria y achiote usando poco aceite.",
    "Agregar el arroz cocido y mezclar.",
    "Incorporar el pollo desmenuzado y un poco de caldo.",
    "Cocinar unos minutos y servir."
  ]
},
{
  id: 14,
  nombre: "Batido energético de avena y plátano",
  categoria: "Merienda",
  origen: "Internacional",
  nutricion: "Deportista",
  imagen: "imagenes/batidodeplatano.jfif",
  tiempo: "5 minutos",
  calorias: 320, proteinas: 13, carbohidratos: 52, grasas: 8, fibra: 7,
  ingredientes: [
    "2 plátanos medianos (240 g)",
    "2/3 taza de avena (55 g)",
    "500 ml de leche",
    "2 cucharaditas de mantequilla de maní (10 g)",
    "1/2 cucharadita de canela molida (1 g)",
    "1 taza de hielo (140 g)"
  ],
  preparacion: [
    "Pelar y cortar el plátano.",
    "Colocar el plátano, la avena y la leche en la licuadora.",
    "Agregar la mantequilla de maní y la canela.",
    "Licuar hasta obtener una mezcla homogénea.",
    "Agregar hielo si se desea y servir."
  ]
},
{
  id: 15,
  nombre: "Ensalada de quinua con pollo",
  categoria: "Almuerzo",
  origen: "Boliviana",
  nutricion: "Deportista",
  imagen: "https://itsonly.recipes/images/recipeimages/herb-infused-quinoa-chicken-salad.webp",
  tiempo: "25 minutos",
  calorias: 380, proteinas: 32, carbohidratos: 38, grasas: 11, fibra: 7,
  ingredientes: [
    "2 tazas de quinua cocida (370 g)",
    "240 g de pechuga de pollo",
    "1 tomate mediano (120 g)",
    "1 pepino mediano (200 g)",
    "1/2 pimiento mediano (60 g)",
    "2 cucharadas de jugo de limón (30 ml)",
    "2 cucharaditas de aceite de oliva (10 ml)",
    "Sal y pimienta al gusto"
  ],
  preparacion: [
    "Lavar la quinua y cocinarla hasta que esté tierna.",
    "Cocinar la pechuga de pollo y cortarla en trozos.",
    "Lavar y picar el tomate, pepino y pimiento.",
    "Mezclar la quinua con las verduras.",
    "Agregar el pollo, el limón y el aceite de oliva.",
    "Mezclar y servir."
  ]
},
{
  id: 16,
  nombre: "Limonada de frutilla sin azúcar",
  categoria: "Bebida",
  origen: "Internacional",
  nutricion: "General",
  imagen: "imagenes/limonfrutilla.jfif",
  tiempo: "10 minutos",
  calorias: 45, proteinas: 1, carbohidratos: 11, grasas: 0, fibra: 2,
  ingredientes: [
    "2 tazas de frutillas frescas (300 g)",
    "2 limones medianos",
    "500 ml de agua fría",
    "10 hojas de menta fresca (5 g)",
    "1 taza de hielo (140 g)"
  ],
  preparacion: [
    "Lavar y retirar las hojas de las frutillas.",
    "Exprimir los limones.",
    "Licuar las frutillas con una taza de agua.",
    "Mezclar con el jugo de limón y el resto del agua.",
    "Agregar hielo y hojas de menta.",
    "Servir sin añadir azúcar."
  ]
},
{
  id: 17,
  nombre: "Sopa de quinua con verduras",
  categoria: "Almuerzo",
  origen: "Boliviana",
  nutricion: "General",
  imagen: "https://itsonly.recipes/images/recipeimages/hearty-vegetable-quinoa-soup.webp",
  tiempo: "35 minutos",
  calorias: 230, proteinas: 9, carbohidratos: 39, grasas: 5, fibra: 7,
  ingredientes: [
    "1/2 taza de quinua cruda (85 g)",
    "2 papas medianas (300 g)",
    "1 zanahoria mediana (100 g)",
    "1 taza de zapallo en cubos (200 g)",
    "1/2 taza de arvejas (80 g)",
    "1 cebolla mediana (100 g)",
    "1 litro de agua o caldo de verduras",
    "2 cucharadas de perejil picado (8 g)",
    "Sal moderada al gusto"
  ],
  preparacion: [
    "Lavar la quinua varias veces.",
    "Picar la papa, zanahoria, zapallo y cebolla.",
    "Colocar el agua o caldo en una olla.",
    "Agregar la cebolla, zanahoria, papa y zapallo.",
    "Incorporar la quinua y cocinar durante unos 20 minutos.",
    "Agregar las arvejas y continuar cocinando hasta que todo esté tierno.",
    "Añadir perejil y servir caliente."
  ]
},
{
  id: 18,
  nombre: "Hamburguesa de garbanzo",
  categoria: "Cena",
  origen: "Internacional",
  nutricion: "Especial",
  imagen: "imagenes/garbanzo.jfif",
  tiempo: "30 minutos",
  calorias: 340, proteinas: 15, carbohidratos: 48, grasas: 10, fibra: 10,
  ingredientes: [
    "1 taza de garbanzos cocidos (165 g)",
    "1/2 cebolla mediana picada (50 g)",
    "2 dientes de ajo (6 g)",
    "4 cucharadas de avena molida (40 g)",
    "2 cucharaditas de perejil picado (4 g)",
    "1 cucharadita de comino molido (2 g)",
    "2 cucharaditas de aceite (10 ml)",
    "2 panes integrales para hamburguesa (120 g)",
    "1 taza de verduras frescas para acompañar (60 g)"
  ],
  preparacion: [
    "Escurrir los garbanzos cocidos.",
    "Aplastarlos con un tenedor hasta formar una pasta.",
    "Agregar la cebolla, el ajo, el perejil y el comino.",
    "Incorporar la avena molida para dar consistencia.",
    "Formar hamburguesas con las manos.",
    "Cocinar en una sartén con poco aceite hasta dorar ambos lados.",
    "Servir en pan integral con verduras frescas."
  ]
},
{
  id: 19,
  nombre: "Empanaditas de arroz al horno",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
  tiempo: "40 minutos",
  calorias: 290,
  proteinas: 9,
  carbohidratos: 43,
  grasas: 9,
  fibra: 2,
  ingredientes: [
    "120 g de harina de arroz",
    "40 g de harina de trigo",
    "1 huevo",
    "80 ml de leche",
    "80 g de queso fresco",
    "30 g de cebolla",
    "30 g de tomate",
    "5 ml de aceite",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar la harina de arroz, la harina de trigo, el polvo de hornear y la sal.",
    "Agregar el huevo, la leche y el aceite. Amasar hasta obtener una masa manejable.",
    "Picar la cebolla y el tomate y mezclarlos con el queso desmenuzado.",
    "Dividir la masa en porciones pequeñas y estirarlas en círculos.",
    "Colocar el relleno en el centro, doblar y sellar los bordes.",
    "Hornear a 180 °C durante 20 a 25 minutos o hasta que estén ligeramente doradas."
  ]
},
{
  id: 20,
  nombre: "Tortilla de maíz con queso",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?w=700",
  tiempo: "25 minutos",
  calorias: 280,
  proteinas: 11,
  carbohidratos: 39,
  grasas: 9,
  fibra: 3,
  ingredientes: [
    "120 g de harina de maíz",
    "100 g de queso fresco",
    "1 huevo",
    "100 ml de leche",
    "5 ml de aceite",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Colocar la harina de maíz en un recipiente.",
    "Agregar el queso desmenuzado, el huevo, la leche, el polvo de hornear y la sal.",
    "Mezclar hasta obtener una masa espesa y uniforme.",
    "Formar tortillas pequeñas con las manos.",
    "Calentar una sartén antiadherente con el aceite.",
    "Cocinar las tortillas por ambos lados hasta que estén doradas y bien cocidas."
  ]
},
{
  id: 21,
  nombre: "Mocochinchi casero con poca azúcar",
  categoria: "Bebida",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700",
  tiempo: "50 minutos",
  calorias: 95,
  proteinas: 1,
  carbohidratos: 24,
  grasas: 0,
  fibra: 1,
  ingredientes: [
    "80 g de duraznos secos para mocochinchi",
    "1 litro de agua",
    "15 g de azúcar",
    "1 rama de canela",
    "2 clavos de olor"
  ],
  preparacion: [
    "Lavar los duraznos secos y dejarlos en remojo durante 20 minutos.",
    "Colocarlos en una olla con el agua, la canela y los clavos de olor.",
    "Cocinar a fuego medio hasta que los duraznos estén blandos.",
    "Agregar el azúcar y mezclar hasta disolver.",
    "Retirar la canela y los clavos de olor.",
    "Dejar enfriar y servir con un durazno en cada vaso."
  ]
},
{
  id: 22,
  nombre: "Majadito de charque con verduras",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Majadito_de_Santa_Cruz.jpg",
  tiempo: "45 minutos",
  calorias: 410,
  proteinas: 25,
  carbohidratos: 55,
  grasas: 10,
  fibra: 4,
  ingredientes: [
    "100 g de charque de res",
    "120 g de arroz crudo",
    "80 g de cebolla",
    "100 g de tomate",
    "50 g de pimentón",
    "10 ml de aceite",
    "500 ml de agua",
    "2 g de ajo",
    "1 g de urucú o achiote",
    "1 g de sal",
    "5 g de cebollita verde"
  ],
  preparacion: [
    "Desalar el charque en agua y cocinarlo hasta que esté tierno.",
    "Desmenuzar el charque en tiras pequeñas.",
    "Picar la cebolla, el tomate, el pimentón y el ajo.",
    "Calentar el aceite y sofreír las verduras con el urucú.",
    "Agregar el charque y el arroz. Mezclar para integrar los sabores.",
    "Añadir el agua y cocinar a fuego medio hasta que el arroz esté blando.",
    "Servir con cebollita verde picada."
  ]
},
{
  id: 23,
  nombre: "Huminta al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/huminta.jfif",
  tiempo: "45 minutos",
  calorias: 330,
  proteinas: 12,
  carbohidratos: 48,
  grasas: 11,
  fibra: 4,
  ingredientes: [
    "300 g de choclo desgranado",
    "80 g de queso fresco",
    "1 huevo",
    "40 ml de leche",
    "10 g de mantequilla",
    "5 g de azúcar",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Desgranar el choclo y licuarlo o molerlo hasta obtener una mezcla espesa.",
    "Agregar el huevo, la leche, la mantequilla derretida, el azúcar y la sal.",
    "Incorporar el polvo de hornear y mezclar.",
    "Desmenuzar el queso y agregarlo a la preparación.",
    "Distribuir la mezcla en dos moldes pequeños previamente engrasados.",
    "Hornear a 180 °C durante 30 a 35 minutos, hasta que esté firme y dorada."
  ]
},
{
  id: 24,
  nombre: "Keperí al horno con yuca",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/keperi.jfif",
  tiempo: "60 minutos",
  calorias: 430,
  proteinas: 35,
  carbohidratos: 39,
  grasas: 15,
  fibra: 4,
  ingredientes: [
    "300 g de keperí de res con poca grasa",
    "250 g de yuca pelada",
    "100 g de tomate",
    "80 g de cebolla",
    "100 g de lechuga",
    "100 g de pepino",
    "20 ml de jugo de limón",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Limpiar la carne y retirar el exceso de grasa visible.",
    "Condimentar con ajo, pimienta, limón y sal moderada.",
    "Colocar la carne en una fuente con un poco de agua y cubrir con papel aluminio.",
    "Hornear a 180 °C hasta que esté tierna, aproximadamente 45 a 50 minutos, según el grosor.",
    "Pelar la yuca, retirar la fibra central y cocinarla en agua hasta que esté blanda.",
    "Lavar y cortar la lechuga, el tomate, la cebolla y el pepino.",
    "Servir la carne con la yuca y la ensalada."
  ]
},
{
  id: 25,
  nombre: "Caldo de gallina criolla con verduras",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/caldo.jfif",
  tiempo: "55 minutos",
  calorias: 310,
  proteinas: 27,
  carbohidratos: 30,
  grasas: 9,
  fibra: 4,
  ingredientes: [
    "250 g de gallina sin piel",
    "150 g de papa",
    "100 g de zanahoria",
    "80 g de cebolla",
    "100 g de zapallo",
    "30 g de arroz crudo",
    "1 litro de agua",
    "2 g de ajo",
    "2 g de sal",
    "5 g de perejil fresco"
  ],
  preparacion: [
    "Cortar la gallina en piezas pequeñas y retirar la piel.",
    "Colocar la gallina en una olla con el agua y el ajo.",
    "Cocinar hasta que la carne comience a ablandarse, retirando la espuma que se forme.",
    "Agregar la cebolla, la zanahoria, el zapallo y la papa cortados.",
    "Incorporar el arroz y cocinar hasta que todos los ingredientes estén tiernos.",
    "Agregar la sal moderadamente y el perejil picado.",
    "Servir caliente, repartiendo la carne y las verduras en dos platos."
  ]
},
{
  id: 26,
  nombre: "Ensalada de palmito con huevo",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700",
  tiempo: "15 minutos",
  calorias: 250,
  proteinas: 15,
  carbohidratos: 18,
  grasas: 13,
  fibra: 6,
  ingredientes: [
    "180 g de palmito escurrido",
    "2 huevos",
    "120 g de tomate",
    "100 g de pepino",
    "60 g de lechuga",
    "30 g de cebolla morada",
    "10 ml de jugo de limón",
    "5 ml de aceite de oliva",
    "1 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Cocinar los huevos en agua durante 10 minutos y dejarlos enfriar.",
    "Cortar el palmito en rodajas.",
    "Lavar y cortar el tomate, el pepino, la lechuga y la cebolla.",
    "Pelar los huevos y cortarlos en cuartos.",
    "Mezclar las verduras y el palmito en un recipiente.",
    "Aliñar con limón, aceite, sal y pimienta.",
    "Agregar el huevo y repartir en dos porciones."
  ]
},
{
  id: 27,
  nombre: "Tamal camba al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "imagenes/tamal.jfif",
  tiempo: "50 minutos",
  calorias: 350,
  proteinas: 17,
  carbohidratos: 43,
  grasas: 12,
  fibra: 4,
  ingredientes: [
    "150 g de harina de maíz",
    "120 g de pollo cocido desmenuzado",
    "50 g de cebolla",
    "60 g de tomate",
    "1 huevo",
    "150 ml de caldo de pollo bajo en sal",
    "5 ml de aceite",
    "2 g de ajo",
    "1 g de comino",
    "1 g de sal",
    "2 hojas de plátano limpias"
  ],
  preparacion: [
    "Picar la cebolla y el tomate.",
    "Calentar el aceite y sofreír la cebolla, el tomate y el ajo.",
    "Agregar el pollo desmenuzado y el comino. Cocinar unos minutos.",
    "Mezclar la harina de maíz con el huevo y el caldo hasta formar una masa espesa.",
    "Colocar una porción de masa sobre cada hoja de plátano.",
    "Añadir el relleno de pollo y cubrir con un poco más de masa.",
    "Doblar las hojas para envolver los tamales.",
    "Hornear a 180 °C durante aproximadamente 30 minutos, hasta que la masa esté cocida."
  ]
},
{
  id: 28,
  nombre: "Tortilla de yuca con queso",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
  tiempo: "30 minutos",
  calorias: 320,
  proteinas: 12,
  carbohidratos: 46,
  grasas: 10,
  fibra: 3,
  ingredientes: [
    "250 g de yuca pelada",
    "80 g de queso fresco",
    "1 huevo",
    "20 g de harina de trigo",
    "5 ml de aceite",
    "1 g de sal"
  ],
  preparacion: [
    "Pelar la yuca, retirar la fibra central y cocinarla en agua hasta que esté blanda.",
    "Escurrir y aplastar hasta obtener un puré.",
    "Agregar el queso desmenuzado, el huevo, la harina y la sal.",
    "Mezclar hasta formar una masa que se pueda moldear.",
    "Dividir en dos porciones y dar forma de tortilla.",
    "Cocinar en una sartén antiadherente con el aceite, dorando ambos lados.",
    "Servir caliente."
  ]
},
{
  id: 29,
  nombre: "Pira caldo de pescado",
  categoria: "Cena",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
  tiempo: "35 minutos",
  calorias: 300,
  proteinas: 28,
  carbohidratos: 29,
  grasas: 8,
  fibra: 5,
  ingredientes: [
    "250 g de pescado de río sin espinas",
    "150 g de yuca",
    "100 g de papa",
    "100 g de tomate",
    "60 g de cebolla",
    "60 g de pimentón",
    "800 ml de agua",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "5 g de cilantro fresco"
  ],
  preparacion: [
    "Revisar cuidadosamente el pescado para retirar todas las espinas.",
    "Picar la cebolla, el tomate, el pimentón y el ajo.",
    "Calentar el aceite y sofreír las verduras.",
    "Agregar el agua, la yuca y la papa cortadas en trozos.",
    "Cocinar hasta que los tubérculos estén casi tiernos.",
    "Incorporar el pescado y cocinar suavemente hasta que esté completamente cocido.",
    "Agregar sal moderadamente y cilantro picado.",
    "Servir caliente."
  ]
},
{
  id: 30,
  nombre: "Rosquitas de maíz al horno",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=700",
  tiempo: "35 minutos",
  calorias: 270,
  proteinas: 7,
  carbohidratos: 43,
  grasas: 8,
  fibra: 3,
  ingredientes: [
    "120 g de harina de maíz",
    "60 g de harina de trigo",
    "1 huevo",
    "40 ml de leche",
    "15 g de mantequilla",
    "10 g de azúcar",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar la harina de maíz, la harina de trigo, el polvo de hornear, el azúcar y la sal.",
    "Agregar el huevo, la leche y la mantequilla.",
    "Amasar hasta obtener una masa suave y manejable.",
    "Dividir en pequeñas porciones y formar rosquitas.",
    "Colocar en una bandeja para horno.",
    "Hornear a 180 °C durante 15 a 20 minutos, hasta que estén ligeramente doradas.",
    "Dejar enfriar antes de servir."
  ]
},
{
  id: 31,
  nombre: "Rosquitas cruceñas de maíz",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "35 minutos",
  calorias: 280,
  proteinas: 7,
  carbohidratos: 43,
  grasas: 9,
  fibra: 3,
  ingredientes: [
    "120 g de harina de maíz",
    "60 g de harina de trigo",
    "1 huevo",
    "40 ml de leche",
    "15 g de mantequilla",
    "10 g de azúcar",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar las harinas, el polvo de hornear, el azúcar y la sal.",
    "Agregar el huevo, la leche y la mantequilla.",
    "Amasar hasta obtener una masa suave.",
    "Formar rosquitas pequeñas y colocarlas en una bandeja.",
    "Hornear a 180 °C durante 15 a 20 minutos, hasta que estén ligeramente doradas.",
    "Dejar enfriar antes de servir."
  ],
  imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700"
},
{
  id: 32,
  nombre: "Tojorí tradicional",
  categoria: "Bebida",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 190,
  proteinas: 4,
  carbohidratos: 42,
  grasas: 2,
  fibra: 3,
  ingredientes: [
    "100 g de maíz willkaparu molido grueso",
    "700 ml de agua",
    "200 ml de leche",
    "15 g de azúcar",
    "1 rama de canela",
    "1 clavo de olor"
  ],
  preparacion: [
    "Lavar el maíz y dejarlo en remojo durante 20 minutos.",
    "Colocar el maíz en una olla con el agua, la canela y el clavo de olor.",
    "Cocinar a fuego medio, removiendo ocasionalmente, hasta que el maíz esté blando.",
    "Agregar la leche y el azúcar.",
    "Cocinar unos minutos más hasta integrar los sabores.",
    "Retirar la canela y el clavo. Servir caliente."
  ],
  imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
},
{
  id: 33,
  nombre: "Refresco de mocochinchi con limón",
  categoria: "Bebida",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "50 minutos",
  calorias: 90,
  proteinas: 1,
  carbohidratos: 23,
  grasas: 0,
  fibra: 1,
  ingredientes: [
    "70 g de duraznos secos",
    "900 ml de agua",
    "10 g de azúcar",
    "10 ml de jugo de limón",
    "1 rama de canela",
    "2 clavos de olor",
    "100 g de hielo"
  ],
  preparacion: [
    "Lavar los duraznos secos y remojarlos durante 20 minutos.",
    "Colocarlos en una olla con el agua, la canela y los clavos.",
    "Cocinar hasta que los duraznos estén blandos.",
    "Agregar el azúcar y mezclar.",
    "Dejar enfriar y añadir el jugo de limón.",
    "Servir con hielo y un durazno en cada vaso."
  ],
  imagen: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=700"
},
{
  id: 34,
  nombre: "Llaucha paceña al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "50 minutos",
  calorias: 360,
  proteinas: 14,
  carbohidratos: 48,
  grasas: 12,
  fibra: 3,
  ingredientes: [
    "160 g de harina de trigo",
    "100 g de queso fresco",
    "80 ml de leche",
    "1 huevo",
    "10 g de mantequilla",
    "3 g de levadura seca",
    "5 g de azúcar",
    "1 g de sal",
    "10 g de harina de trigo adicional para espolvorear"
  ],
  preparacion: [
    "Mezclar la harina con la levadura, el azúcar y la sal.",
    "Agregar la leche y la mitad del huevo batido.",
    "Amasar hasta obtener una masa suave y dejar reposar 20 minutos.",
    "Desmenuzar el queso y mezclarlo con la mantequilla.",
    "Dividir la masa en dos partes y estirarlas en forma ovalada.",
    "Colocar el queso en el centro y cerrar los bordes dejando una abertura pequeña.",
    "Pincelar con el resto del huevo y hornear a 190 °C durante 20 minutos."
  ],
  imagen: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700"
},
{
  id: 35,
  nombre: "Pan de arroz cruceño",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 340,
  proteinas: 10,
  carbohidratos: 48,
  grasas: 12,
  fibra: 2,
  ingredientes: [
    "150 g de harina de arroz",
    "100 g de queso fresco",
    "80 ml de leche",
    "30 g de mantequilla",
    "1 huevo",
    "3 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Colocar la harina de arroz y el polvo de hornear en un recipiente.",
    "Agregar el queso desmenuzado y la sal.",
    "Incorporar la mantequilla, el huevo y la leche.",
    "Mezclar hasta formar una masa húmeda y manejable.",
    "Formar dos panes medianos y colocarlos en una bandeja.",
    "Hornear a 180 °C durante 25 a 30 minutos, hasta que estén cocidos y ligeramente dorados."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Pan_de_arroz%2C_Bolivia.jpg"
},
{
  id: 36,
  nombre: "Silpancho cochabambino",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Cochabamba",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 490,
  proteinas: 32,
  carbohidratos: 52,
  grasas: 17,
  fibra: 5,
  ingredientes: [
    "220 g de carne de res magra",
    "250 g de papa",
    "100 g de arroz crudo",
    "2 huevos",
    "120 g de tomate",
    "60 g de cebolla morada",
    "20 ml de jugo de limón",
    "10 ml de aceite",
    "2 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Cocinar las papas en agua hasta que estén tiernas. Cortarlas en rodajas.",
    "Cocinar el arroz en agua hasta que esté blando.",
    "Aplanar la carne hasta obtener filetes delgados y condimentar.",
    "Cocinar la carne en una sartén con parte del aceite.",
    "Dorar ligeramente las rodajas de papa.",
    "Preparar los huevos en una sartén antiadherente.",
    "Picar el tomate y la cebolla, y aliñarlos con limón.",
    "Servir el arroz, las papas, la carne, el huevo y la ensalada."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Silpancho01.jpg",
},
{
  id: 37,
  nombre: "Sajta de pollo",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "50 minutos",
  calorias: 440,
  proteinas: 34,
  carbohidratos: 43,
  grasas: 15,
  fibra: 6,
  ingredientes: [
    "300 g de pollo sin piel",
    "250 g de papa",
    "100 g de arvejas",
    "80 g de cebolla",
    "100 g de tomate",
    "20 g de ají amarillo molido",
    "100 g de tunta remojada",
    "10 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de comino"
  ],
  preparacion: [
    "Cocinar el pollo en agua hasta que esté casi tierno.",
    "Picar la cebolla, el tomate y el ajo.",
    "Calentar el aceite y sofreír las verduras con el ají amarillo y el comino.",
    "Agregar el pollo y un poco de su caldo.",
    "Incorporar las papas y las arvejas.",
    "Cocinar hasta que las papas estén tiernas y la salsa haya espesado.",
    "Cocinar la tunta remojada en agua limpia hasta que esté blanda.",
    "Servir el pollo con la papa, la salsa y la tunta."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Pacumutu_Bolivia.jpg"
},
{
  id: 38,
  nombre: "Pacumuto de res con ensalada",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "Deportista",
  tiempo: "35 minutos",
  calorias: 390,
  proteinas: 32,
  carbohidratos: 27,
  grasas: 17,
  fibra: 5,
  ingredientes: [
    "250 g de carne de res magra",
    "100 g de pimentón",
    "100 g de cebolla",
    "150 g de tomate",
    "100 g de pepino",
    "100 g de lechuga",
    "10 ml de aceite",
    "15 ml de jugo de limón",
    "2 g de ajo",
    "2 g de sal",
    "1 g de pimienta",
    "2 palitos para brochetas"
  ],
  preparacion: [
    "Cortar la carne en cubos y condimentar con ajo, pimienta y sal.",
    "Cortar el pimentón y la cebolla en trozos.",
    "Armar las brochetas alternando la carne con las verduras.",
    "Cocinar en una plancha con el aceite, girando para dorar todos los lados.",
    "Lavar y cortar la lechuga, el tomate y el pepino.",
    "Aliñar la ensalada con el jugo de limón y servir junto a las brochetas."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Pacumutu_Bolivia.jpg",
},
{
  id: 39,
  nombre: "Buñuelos bolivianos al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "50 minutos",
  calorias: 320,
  proteinas: 9,
  carbohidratos: 51,
  grasas: 9,
  fibra: 2,
  ingredientes: [
    "160 g de harina de trigo",
    "1 huevo",
    "100 ml de agua tibia",
    "3 g de levadura seca",
    "10 g de azúcar",
    "5 ml de aceite",
    "1 g de sal",
    "10 g de miel"
  ],
  preparacion: [
    "Mezclar la harina con la levadura, el azúcar y la sal.",
    "Agregar el huevo y el agua tibia poco a poco.",
    "Batir hasta obtener una masa suave y pegajosa.",
    "Dejar reposar tapada durante 30 minutos.",
    "Formar dos porciones y colocarlas en una bandeja ligeramente aceitada.",
    "Hornear a 190 °C hasta que estén doradas y cocidas.",
    "Servir con una pequeña cantidad de miel."
  ],
  imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700"
},
{
  id: 40,
  nombre: "Phisara de quinua con huevo",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Oruro",
  nutricion: "Deportista",
  tiempo: "30 minutos",
  calorias: 350,
  proteinas: 17,
  carbohidratos: 43,
  grasas: 12,
  fibra: 5,
  ingredientes: [
    "120 g de quinua",
    "2 huevos",
    "60 g de cebolla",
    "80 g de tomate",
    "5 ml de aceite",
    "250 ml de agua",
    "2 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Lavar la quinua varias veces hasta retirar la saponina.",
    "Cocinarla con el agua a fuego bajo hasta que esté tierna y suelta.",
    "Picar la cebolla y el tomate.",
    "Sofreír las verduras con el aceite.",
    "Agregar la quinua cocida y mezclar.",
    "Cocinar los huevos en una sartén antiadherente.",
    "Servir la phisara acompañada de los huevos."
  ],
  imagen: "imagenes/phisara.jfif"
},
{
  id: 41,
  nombre: "Picante de pollo chuquisaqueño",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Chuquisaca",
  nutricion: "General",
  tiempo: "50 minutos",
  calorias: 420,
  proteinas: 33,
  carbohidratos: 38,
  grasas: 15,
  fibra: 6,
  ingredientes: [
    "300 g de pollo sin piel",
    "250 g de papa",
    "100 g de arvejas",
    "80 g de cebolla",
    "100 g de tomate",
    "25 g de ají rojo molido",
    "100 g de arroz crudo",
    "10 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de comino"
  ],
  preparacion: [
    "Cocinar el arroz en agua hasta que esté blando.",
    "Cocinar el pollo en una olla con agua hasta que esté casi tierno.",
    "Picar la cebolla, el tomate y el ajo.",
    "Sofreír las verduras con el aceite y el ají rojo.",
    "Agregar el pollo, el comino y un poco de caldo.",
    "Incorporar las papas y las arvejas.",
    "Cocinar hasta que el pollo y las papas estén completamente cocidos.",
    "Servir con el arroz."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Picante_de_pollo.jpg",
},
{
  id: 42,
  nombre: "Chairo paceño ligero",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "55 minutos",
  calorias: 350,
  proteinas: 22,
  carbohidratos: 46,
  grasas: 9,
  fibra: 7,
  ingredientes: [
    "120 g de carne de res magra",
    "100 g de chuño seco",
    "150 g de papa",
    "100 g de zanahoria",
    "80 g de zapallo",
    "60 g de cebolla",
    "30 g de trigo mote cocido",
    "1 litro de agua",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal"
  ],
  preparacion: [
    "Remojar el chuño con anticipación, lavarlo y cortarlo en trozos.",
    "Cortar la carne y las verduras.",
    "Sofreír la cebolla y el ajo con el aceite.",
    "Agregar la carne y el agua. Cocinar hasta que comience a ablandarse.",
    "Incorporar la zanahoria, el zapallo, la papa y el chuño.",
    "Agregar el trigo mote y cocinar hasta que todos los ingredientes estén tiernos.",
    "Sazonar moderadamente y servir caliente."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Plato_de_Chairo.jpg",
},
{
  id: 43,
  nombre: "Saice tarijeño",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Tarija",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 430,
  proteinas: 27,
  carbohidratos: 45,
  grasas: 15,
  fibra: 7,
  ingredientes: [
    "220 g de carne de res molida magra",
    "200 g de papa",
    "100 g de arvejas",
    "100 g de tomate",
    "80 g de cebolla",
    "15 g de ají rojo molido",
    "100 g de arroz crudo",
    "10 ml de aceite",
    "2 g de ajo",
    "2 g de comino",
    "2 g de sal"
  ],
  preparacion: [
    "Cocinar el arroz en agua hasta que esté blando.",
    "Pelar y cortar las papas en cubos pequeños.",
    "Picar la cebolla, el tomate y el ajo.",
    "Sofreír las verduras con el aceite y el ají rojo.",
    "Agregar la carne molida y cocinar hasta que cambie de color.",
    "Incorporar las papas, las arvejas, el comino y un poco de agua.",
    "Cocinar hasta que las papas estén tiernas y la salsa espese.",
    "Servir acompañado de arroz."
  ],
  imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
},
{
  id: 44,
  nombre: "Falso conejo boliviano",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 440,
  proteinas: 31,
  carbohidratos: 42,
  grasas: 16,
  fibra: 6,
  ingredientes: [
    "240 g de carne de res magra en filetes",
    "30 g de pan molido",
    "200 g de papa",
    "100 g de tomate",
    "80 g de cebolla",
    "15 g de ají rojo molido",
    "100 g de arroz crudo",
    "10 ml de aceite",
    "1 huevo",
    "2 g de ajo",
    "2 g de sal"
  ],
  preparacion: [
    "Cocinar el arroz en agua hasta que esté tierno.",
    "Cocinar las papas en agua y reservar.",
    "Pasar los filetes de carne por el huevo batido y luego por el pan molido.",
    "Dorar los filetes en una sartén con parte del aceite.",
    "Picar la cebolla, el tomate y el ajo.",
    "Sofreír las verduras con el aceite restante y agregar el ají rojo.",
    "Añadir un poco de agua y cocinar hasta formar una salsa.",
    "Incorporar los filetes a la salsa y cocinar unos minutos.",
    "Servir con papa y arroz."
  ],
  imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
},
{
  id: 45,
  nombre: "Empanadas de queso al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Chuquisaca",
  nutricion: "General",
  tiempo: "40 minutos",
  calorias: 330,
  proteinas: 12,
  carbohidratos: 43,
  grasas: 12,
  fibra: 2,
  ingredientes: [
    "160 g de harina de trigo",
    "100 g de queso fresco",
    "1 huevo",
    "50 ml de leche",
    "15 g de mantequilla",
    "5 g de azúcar",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar la harina, el polvo de hornear, el azúcar y la sal.",
    "Agregar la mantequilla, el huevo y la leche.",
    "Amasar hasta obtener una masa suave.",
    "Dividir en dos porciones y estirar cada una en forma circular.",
    "Colocar el queso desmenuzado en el centro.",
    "Doblar y sellar los bordes.",
    "Hornear a 180 °C durante 20 a 25 minutos, hasta que estén doradas."
  ],
  imagen: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
},
{
  id: 46,
  nombre: "Masaco de yuca con queso",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "30 minutos",
  calorias: 310,
  proteinas: 10,
  carbohidratos: 46,
  grasas: 10,
  fibra: 3,
  ingredientes: [
    "300 g de yuca pelada",
    "80 g de queso fresco",
    "5 ml de aceite",
    "1 g de sal",
    "500 ml de agua"
  ],
  preparacion: [
    "Pelar la yuca y retirar la fibra central.",
    "Cocinarla en agua hasta que esté blanda.",
    "Escurrir y aplastar mientras todavía esté caliente.",
    "Agregar el queso desmenuzado y la sal.",
    "Mezclar hasta obtener una preparación uniforme.",
    "Formar dos porciones y servir tibias."
  ],
  imagen: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=700"
},
{
  id: 47,
  nombre: "Cuñapé al horno",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "30 minutos",
  calorias: 340,
  proteinas: 12,
  carbohidratos: 43,
  grasas: 13,
  fibra: 1,
  ingredientes: [
    "140 g de almidón de yuca",
    "120 g de queso fresco",
    "1 huevo",
    "40 ml de leche",
    "1 g de sal"
  ],
  preparacion: [
    "Colocar el almidón de yuca en un recipiente.",
    "Agregar el queso desmenuzado y mezclar.",
    "Incorporar el huevo y la leche poco a poco.",
    "Amasar hasta obtener una masa suave que no se pegue demasiado.",
    "Formar pequeñas bolitas y hacer un hueco en el centro.",
    "Colocar en una bandeja y hornear a 180 °C durante 15 a 20 minutos."
  ],
  imagen: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Cu%C3%B1ap%C3%A9.jpg",
},
{
  id: 48,
  nombre: "Empanadas de arroz con queso",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "35 minutos",
  calorias: 320,
  proteinas: 11,
  carbohidratos: 45,
  grasas: 10,
  fibra: 2,
  ingredientes: [
    "130 g de harina de arroz",
    "50 g de harina de trigo",
    "100 g de queso fresco",
    "1 huevo",
    "60 ml de leche",
    "10 g de mantequilla",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar la harina de arroz, la harina de trigo, el polvo de hornear y la sal.",
    "Agregar el huevo, la leche y la mantequilla.",
    "Amasar hasta formar una masa suave.",
    "Dividir la masa en porciones y estirarlas en círculos.",
    "Colocar el queso desmenuzado en el centro.",
    "Doblar y sellar los bordes.",
    "Hornear a 180 °C durante 20 minutos o hasta que estén doradas."
  ],
  imagen: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
},
{
  id: 49,
  nombre: "Tamal de choclo al horno",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 300,
  proteinas: 10,
  carbohidratos: 45,
  grasas: 9,
  fibra: 4,
  ingredientes: [
    "300 g de choclo desgranado",
    "60 g de queso fresco",
    "1 huevo",
    "40 ml de leche",
    "10 g de mantequilla",
    "5 g de azúcar",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Moler o licuar el choclo hasta obtener una mezcla espesa.",
    "Agregar el huevo, la leche, la mantequilla, el azúcar y la sal.",
    "Incorporar el polvo de hornear y mezclar.",
    "Agregar el queso desmenuzado.",
    "Colocar la mezcla en dos moldes pequeños.",
    "Hornear a 180 °C durante 30 minutos o hasta que esté firme y cocida."
  ],
  imagen: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
},
{
  id: 50,
  nombre: "Tortillas de maíz con queso",
  categoria: "Merienda",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "25 minutos",
  calorias: 290,
  proteinas: 11,
  carbohidratos: 41,
  grasas: 9,
  fibra: 3,
  ingredientes: [
    "120 g de harina de maíz",
    "100 g de queso fresco",
    "1 huevo",
    "100 ml de leche",
    "5 ml de aceite",
    "2 g de polvo de hornear",
    "1 g de sal"
  ],
  preparacion: [
    "Mezclar la harina de maíz con el polvo de hornear y la sal.",
    "Agregar el queso desmenuzado, el huevo y la leche.",
    "Mezclar hasta formar una masa espesa.",
    "Dividir en dos porciones y formar tortillas.",
    "Cocinar en una sartén antiadherente con el aceite.",
    "Dorar por ambos lados y servir."
  ],
  imagen: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?w=700"
},
{
  id: 51,
  nombre: "Huevos con arroz y plátano",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "25 minutos",
  calorias: 370,
  proteinas: 15,
  carbohidratos: 49,
  grasas: 13,
  fibra: 3,
  ingredientes: [
    "100 g de arroz crudo",
    "2 huevos",
    "150 g de plátano maduro",
    "5 ml de aceite",
    "250 ml de agua",
    "1 g de sal"
  ],
  preparacion: [
    "Lavar el arroz y cocinarlo con el agua hasta que esté tierno.",
    "Pelar el plátano y cortarlo en rodajas.",
    "Dorar el plátano en una sartén antiadherente con una pequeña cantidad de aceite.",
    "Preparar los huevos revueltos en la misma sartén.",
    "Servir el arroz acompañado del huevo y el plátano."
  ],
  imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
  id: 52,
  nombre: "Api morado casero",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Oruro",
  nutricion: "General",
  tiempo: "30 minutos",
  calorias: 190,
  proteinas: 3,
  carbohidratos: 43,
  grasas: 1,
  fibra: 3,
  ingredientes: [
    "80 g de harina de maíz morado",
    "700 ml de agua",
    "150 ml de agua adicional para disolver la harina",
    "15 g de azúcar",
    "1 rama de canela",
    "2 clavos de olor",
    "10 ml de jugo de limón"
  ],
  preparacion: [
    "Disolver la harina de maíz morado en el agua adicional.",
    "Calentar el resto del agua con la canela y los clavos.",
    "Agregar la harina disuelta poco a poco, removiendo constantemente.",
    "Cocinar a fuego bajo hasta que espese.",
    "Añadir el azúcar y el jugo de limón.",
    "Retirar la canela y los clavos. Servir caliente."
  ],
  imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
},
{
  id: 53,
  nombre: "Phisara de quinua con leche",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Oruro",
  nutricion: "General",
  tiempo: "25 minutos",
  calorias: 300,
  proteinas: 11,
  carbohidratos: 48,
  grasas: 7,
  fibra: 5,
  ingredientes: [
    "100 g de quinua",
    "250 ml de leche semidescremada",
    "150 ml de agua",
    "10 g de azúcar",
    "1 g de canela molida",
    "1 rama pequeña de canela"
  ],
  preparacion: [
    "Lavar la quinua varias veces hasta retirar la saponina.",
    "Cocinarla con el agua hasta que esté tierna.",
    "Agregar la leche y la rama de canela.",
    "Cocinar a fuego bajo, removiendo para evitar que se pegue.",
    "Añadir el azúcar y la canela molida.",
    "Retirar la rama de canela y servir tibia."
  ],
  imagen: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=700"
},
{
  id: 54,
  nombre: "Majadito de charque con ensalada",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 430,
  proteinas: 26,
  carbohidratos: 55,
  grasas: 12,
  fibra: 4,
  ingredientes: [
    "100 g de charque de res",
    "120 g de arroz crudo",
    "80 g de cebolla",
    "100 g de tomate",
    "50 g de pimentón",
    "100 g de lechuga",
    "10 ml de aceite",
    "500 ml de agua",
    "2 g de ajo",
    "1 g de urucú",
    "2 g de sal"
  ],
  preparacion: [
    "Desalar el charque y cocinarlo hasta que esté tierno.",
    "Desmenuzar la carne en tiras pequeñas.",
    "Picar la cebolla, el tomate, el pimentón y el ajo.",
    "Sofreír las verduras con el aceite y el urucú.",
    "Agregar el charque y el arroz.",
    "Incorporar el agua y cocinar hasta que el arroz esté blando.",
    "Lavar la lechuga y servirla como acompañamiento."
  ],
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Majadito_de_Santa_Cruz.jpg"
},
{
  id: 55,
  nombre: "Pescado de río con yuca",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "35 minutos",
  calorias: 390,
  proteinas: 31,
  carbohidratos: 39,
  grasas: 12,
  fibra: 4,
  ingredientes: [
    "300 g de filete de pescado de río sin espinas",
    "250 g de yuca",
    "100 g de tomate",
    "60 g de cebolla",
    "100 g de pepino",
    "15 ml de jugo de limón",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Pelar la yuca, retirar la fibra central y cortarla en trozos.",
    "Cocinar la yuca en agua hasta que esté blanda.",
    "Revisar el pescado para retirar cualquier espina y condimentarlo con ajo, limón y pimienta.",
    "Cocinar el pescado en una plancha con el aceite hasta que esté completamente cocido.",
    "Picar el tomate, la cebolla y el pepino.",
    "Servir el pescado con la yuca y la ensalada."
  ],
  imagen: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
},
{
  id: 56,
  nombre: "Chicharrón de cerdo al horno",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Cochabamba",
  nutricion: "General",
  tiempo: "60 minutos",
  calorias: 460,
  proteinas: 30,
  carbohidratos: 39,
  grasas: 21,
  fibra: 5,
  ingredientes: [
    "250 g de carne de cerdo magra",
    "200 g de mote cocido",
    "150 g de papa",
    "100 g de tomate",
    "50 g de cebolla",
    "15 ml de jugo de limón",
    "2 g de ajo",
    "2 g de comino",
    "2 g de sal",
    "1 g de pimienta"
  ],
  preparacion: [
    "Cortar la carne de cerdo en trozos medianos y retirar el exceso de grasa visible.",
    "Condimentar con ajo, comino, pimienta y sal.",
    "Colocar la carne en una fuente con un poco de agua y cubrir con papel aluminio.",
    "Hornear a 190 °C hasta que esté tierna.",
    "Retirar el papel aluminio y continuar horneando hasta dorar.",
    "Cocinar las papas en agua hasta que estén tiernas.",
    "Picar el tomate y la cebolla y aliñar con limón.",
    "Servir la carne con mote, papa y ensalada."
  ],
  imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
},
{
  id: 57,
  nombre: "Sopa de quinua con verduras",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "Potosí",
  nutricion: "General",
  tiempo: "40 minutos",
  calorias: 290,
  proteinas: 11,
  carbohidratos: 47,
  grasas: 7,
  fibra: 7,
  ingredientes: [
    "100 g de quinua",
    "150 g de papa",
    "100 g de zanahoria",
    "100 g de zapallo",
    "60 g de cebolla",
    "50 g de arvejas",
    "900 ml de agua",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "5 g de perejil"
  ],
  preparacion: [
    "Lavar la quinua varias veces hasta retirar la saponina.",
    "Picar la cebolla y el ajo.",
    "Sofreír la cebolla y el ajo con el aceite.",
    "Agregar el agua, la quinua y las verduras cortadas.",
    "Cocinar a fuego medio hasta que la quinua y las verduras estén tiernas.",
    "Añadir la sal moderadamente y el perejil picado.",
    "Servir caliente."
  ],
  imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
  id: 58,
  nombre: "Ají de papalisa",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "40 minutos",
  calorias: 330,
  proteinas: 15,
  carbohidratos: 43,
  grasas: 11,
  fibra: 6,
  ingredientes: [
    "300 g de papalisa",
    "120 g de carne de res magra",
    "100 g de papa",
    "80 g de cebolla",
    "100 g de tomate",
    "15 g de ají amarillo molido",
    "5 ml de aceite",
    "2 g de ajo",
    "2 g de sal",
    "1 g de comino"
  ],
  preparacion: [
    "Lavar bien la papalisa y cocinarla en agua hasta que esté tierna.",
    "Cortar la carne y la papa en trozos pequeños.",
    "Picar la cebolla, el tomate y el ajo.",
    "Sofreír las verduras con el aceite, el ají amarillo y el comino.",
    "Agregar la carne y cocinar hasta que esté dorada.",
    "Incorporar la papa y un poco de agua.",
    "Agregar la papalisa y cocinar hasta que todos los ingredientes estén tiernos.",
    "Sazonar moderadamente y servir caliente."
  ],
  imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
  id: 59,
  nombre: "Ensalada de quinua con tarwi",
  categoria: "Almuerzo",
  origen: "Boliviana",
  departamento: "La Paz",
  nutricion: "General",
  tiempo: "25 minutos",
  calorias: 340,
  proteinas: 17,
  carbohidratos: 43,
  grasas: 11,
  fibra: 9,
  ingredientes: [
    "100 g de quinua cruda",
    "120 g de tarwi cocido y desamargado",
    "120 g de tomate",
    "100 g de pepino",
    "60 g de zanahoria",
    "30 g de cebolla morada",
    "15 ml de jugo de limón",
    "5 ml de aceite de oliva",
    "1 g de sal"
  ],
  preparacion: [
    "Lavar la quinua y cocinarla en agua hasta que esté tierna.",
    "Escurrir la quinua y dejarla enfriar.",
    "Utilizar tarwi previamente cocido y correctamente desamargado.",
    "Lavar y cortar el tomate, el pepino, la zanahoria y la cebolla.",
    "Mezclar la quinua con el tarwi y las verduras.",
    "Aliñar con limón, aceite y sal moderada.",
    "Servir en dos porciones."
  ],
  imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
},
{
  id: 60,
  nombre: "Huminta a la olla",
  categoria: "Desayuno",
  origen: "Boliviana",
  departamento: "Santa Cruz",
  nutricion: "General",
  tiempo: "45 minutos",
  calorias: 330,
  proteinas: 11,
  carbohidratos: 47,
  grasas: 11,
  fibra: 4,
  ingredientes: [
    "300 g de choclo desgranado",
    "80 g de queso fresco",
    "1 huevo",
    "40 ml de leche",
    "10 g de mantequilla",
    "5 g de azúcar",
    "1 g de sal",
    "2 hojas de choclo limpias"
  ],
  preparacion: [
    "Moler o licuar el choclo hasta obtener una mezcla espesa.",
    "Agregar el huevo, la leche, la mantequilla, el azúcar y la sal.",
    "Desmenuzar el queso e incorporarlo a la mezcla.",
    "Colocar una porción de la preparación sobre cada hoja de choclo.",
    "Doblar las hojas para formar paquetes y asegurarlas.",
    "Colocar los paquetes en una olla con agua hasta la mitad de su altura.",
    "Tapar y cocinar al vapor durante 30 a 35 minutos.",
    "Retirar con cuidado y servir tibias."
  ],
  imagen: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
},
{
    id: 61,
    nombre: "Locro de gallina",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "300 g de pollo sin piel",
        "120 g de arroz crudo",
        "200 g de yuca",
        "150 g de zapallo",
        "60 g de cebolla",
        "50 g de pimiento",
        "10 g de cebollita verde",
        "1.2 L de agua",
        "5 ml de aceite",
        "3 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
    id: 62,
    nombre: "Sopa de maní boliviana",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "60 g de maní tostado sin sal",
        "180 g de carne de res magra",
        "150 g de papa",
        "80 g de zanahoria",
        "50 g de arvejas",
        "40 g de cebolla",
        "40 g de fideo",
        "1 L de agua",
        "5 ml de aceite",
        "3 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
    id: 63,
    nombre: "Sopa de arroz con verduras",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "80 g de arroz crudo",
        "150 g de papa",
        "100 g de zanahoria",
        "120 g de zapallo",
        "50 g de cebolla",
        "50 g de arvejas",
        "1 L de agua",
        "5 ml de aceite",
        "3 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
    id: 64,
    nombre: "Sajta de pollo ligera",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "300 g de pollo sin piel",
        "250 g de papa",
        "100 g de cebolla",
        "80 g de arvejas",
        "30 g de ají amarillo molido",
        "10 g de perejil",
        "10 ml de aceite",
        "250 ml de agua",
        "3 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
},
{
    id: 65,
    nombre: "Tortilla de yuca y queso",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "300 g de yuca cocida",
        "2 huevos",
        "80 g de queso fresco",
        "40 g de cebolla",
        "10 g de perejil",
        "5 ml de aceite",
        "2 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 66,
    nombre: "Pescado al horno con vegetales",
    categoria: "Cena",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "300 g de filete de pescado",
        "150 g de zanahoria",
        "150 g de zucchini",
        "100 g de cebolla",
        "15 ml de jugo de limón",
        "10 ml de aceite de oliva",
        "2 g de sal",
        "1 g de pimienta"
    ],
    imagen: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
},
{
    id: 67,
    nombre: "Pastel de papa con carne",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "350 g de papa",
        "180 g de carne molida magra",
        "60 g de cebolla",
        "80 g de tomate",
        "1 huevo",
        "30 ml de leche",
        "5 ml de aceite",
        "2 g de comino",
        "3 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700"
},
{
    id: 68,
    nombre: "Avena con manzana y canela",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "80 g de avena",
        "300 ml de leche",
        "1 manzana mediana (150 g)",
        "1/2 cucharadita de canela",
        "10 g de miel"
    ],
    imagen: "https://images.unsplash.com/photo-1710444224000-273d950eb27b?auto=format&fit=crop&w=900&q=85"
},
{
    id: 69,
    nombre: "Ensalada de frutas con yogur",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "150 g de papaya",
        "100 g de banana",
        "100 g de manzana",
        "200 g de yogur natural",
        "10 ml de jugo de limón"
    ],
    imagen: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=700"
},
{
    id: 70,
    nombre: "Licuado de banana y avena",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "2 bananas medianas (240 g)",
        "300 ml de leche",
        "40 g de avena",
        "1/4 cucharadita de canela",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
{
    id: 71,
    nombre: "Cuñapé al horno",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "180 g de almidón de yuca",
        "150 g de queso fresco rallado",
        "1 huevo",
        "40 ml de leche",
        "5 g de polvo de hornear"
    ],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Cu%C3%B1ap%C3%A9_al_horno.jpg"
},
{
    id: 72,
    nombre: "Masaco de plátano con queso",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "2 plátanos verdes medianos (300 g)",
        "80 g de queso fresco",
        "5 ml de aceite",
        "2 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 73,
    nombre: "Empanaditas de queso al horno",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "200 g de harina de trigo",
        "100 g de queso fresco",
        "1 huevo",
        "40 ml de leche",
        "20 ml de aceite",
        "3 g de polvo de hornear",
        "2 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=700"
},
{
    id: 74,
    nombre: "Sonso de yuca al horno",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "300 g de yuca cocida",
        "100 g de queso fresco rallado",
        "30 ml de leche",
        "5 ml de aceite"
    ],
    imagen: "https://images.unsplash.com/photo-1608198093002-ad4e005484df?w=700"
},
{
    id: 75,
    nombre: "Galletas de avena y banana",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "100 g de avena",
        "2 bananas medianas (240 g)",
        "20 g de pasas",
        "1/2 cucharadita de canela"
    ],
    imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700"
},
{
    id: 76,
    nombre: "Tostadas con queso y tomate",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "4 rebanadas de pan integral (120 g)",
        "80 g de queso fresco",
        "100 g de tomate",
        "5 ml de aceite de oliva",
        "1 g de orégano seco"
    ],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Sonso_de_yuca.jpg"
},
{
    id: 77,
    nombre: "Somó cruceño",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "100 g de maíz frangollo",
        "1.2 L de agua",
        "1 rama de canela (5 g)",
        "3 clavos de olor",
        "20 g de azúcar"
    ],
    imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
},
{
    id: 78,
    nombre: "Mocochinchi casero",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "80 g de duraznos deshidratados",
        "1 L de agua",
        "1 rama de canela (5 g)",
        "2 clavos de olor",
        "25 g de azúcar"
    ],
    imagen: "imagenes/mocochinchi.jfif"
},
{
    id: 79,
    nombre: "Api morado",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "100 g de harina de maíz morado",
        "800 ml de agua",
        "1 rama de canela (5 g)",
        "2 clavos de olor",
        "30 g de azúcar",
        "15 ml de jugo de limón"
    ],
    imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
},
{
    id: 80,
    nombre: "Refresco de tamarindo",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "60 g de pulpa de tamarindo",
        "800 ml de agua",
        "25 g de azúcar",
        "10 ml de jugo de limón"
    ],
    imagen: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=700"
},
{
    id: 81,
    nombre: "Limonada de hierbabuena",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "3 limones medianos (150 g)",
        "700 ml de agua",
        "10 hojas de hierbabuena",
        "20 g de azúcar",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1775264175004-604006f6c8b0?auto=format&fit=crop&w=900&q=85"
},
{
    id: 82,
    nombre: "Jugo natural de acerola",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "200 g de acerola madura",
        "500 ml de agua",
        "15 g de azúcar"
    ],
    imagen: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
},

{
    id: 83,
    nombre: "Locro carretero",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "250 g de charque de res desmenuzado",
        "100 g de arroz crudo",
        "150 g de yuca",
        "120 g de plátano verde",
        "80 g de cebolla",
        "60 g de tomate",
        "1.2 L de agua",
        "5 ml de aceite",
        "2 g de comino",
        "3 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},

{
    id: 84,
    nombre: "Keperí al horno con vegetales",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "300 g de keperí de res sin exceso de grasa",
        "150 g de papa",
        "100 g de zanahoria",
        "100 g de zapallo",
        "60 g de cebolla",
        "10 ml de jugo de limón",
        "5 ml de aceite",
        "2 g de ajo",
        "2 g de comino",
        "2 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
},
{
    id: 85,
    nombre: "Pan de arroz cruceño",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "180 g de harina de arroz",
        "100 g de queso fresco rallado",
        "100 g de yuca cocida y triturada",
        "1 huevo",
        "60 ml de leche",
        "10 g de mantequilla",
        "5 g de polvo de hornear"
    ],
    imagen: "https://images.unsplash.com/photo-1608198093002-ad4e005484df?w=700"
},
{
    id: 86,
    nombre: "Empanadas de arroz al horno",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "160 g de harina de arroz",
        "80 g de queso fresco",
        "1 huevo",
        "50 ml de leche",
        "40 g de cebolla",
        "50 g de tomate",
        "5 ml de aceite",
        "2 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=700"
},
{
    id: 87,
    nombre: "Tortilla de choclo y queso",
    categoria: "Merienda",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "200 g de choclo desgranado",
        "1 huevo",
        "70 g de queso fresco",
        "30 g de harina de trigo",
        "30 ml de leche",
        "5 ml de aceite",
        "2 g de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 88,
    nombre: "Barritas caseras de avena y maní",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "100 g de avena",
        "40 g de maní tostado sin sal",
        "40 g de banana triturada",
        "15 g de miel",
        "10 g de semillas de chía",
        "2 g de canela"
    ],
    imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700"
},
{
    id: 89,
    nombre: "Tortilla de maíz con queso",
    categoria: "Desayuno",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "120 g de harina de maíz",
        "100 ml de agua",
        "60 g de queso fresco",
        "1 huevo",
        "5 ml de aceite",
        "2 g de sal"
    ],
    imagen: "imagenes/tortilla.jfif"
},
{
    id: 90,
    nombre: "Tostadas integrales con huevo y palta",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "4 rebanadas de pan integral (120 g)",
        "2 huevos",
        "100 g de palta",
        "10 ml de jugo de limón",
        "2 g de sal",
        "1 g de pimienta"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 91,
    nombre: "Panqueques de avena y banana",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "80 g de avena molida",
        "1 banana mediana (120 g)",
        "2 huevos",
        "100 ml de leche",
        "3 g de polvo de hornear",
        "5 ml de aceite"
    ],
    imagen: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700"
},
{
    id: 92,
    nombre: "Refresco de piña y canela",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "250 g de piña",
        "700 ml de agua",
        "1 rama de canela (5 g)",
        "15 g de azúcar",
        "10 ml de jugo de limón"
    ],
    imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
},
{
    id: 93,
    nombre: "Licuado de papaya y naranja",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "200 g de papaya",
        "2 naranjas medianas (300 g)",
        "200 ml de agua",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=700"
},
{
    id: 94,
    nombre: "Yogur con avena y mango",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "250 g de yogur natural sin azúcar",
        "50 g de avena",
        "150 g de mango",
        "10 g de semillas de chía",
        "5 g de miel"
    ],
    imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
},
{
    id: 95,
    nombre: "Refresco de cebada",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "General",
    ingredientes: [
        "60 g de cebada perlada",
        "1 L de agua",
        "1 rama de canela (5 g)",
        "2 clavos de olor",
        "20 g de azúcar",
        "10 ml de jugo de limón"
    ],
    imagen: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=700"
},
{
    id: 96,
    nombre: "Batido de frutilla y banana",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "General",
    ingredientes: [
        "150 g de frutillas",
        "1 banana mediana (120 g)",
        "300 ml de leche",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
{
    id: 97,
    nombre: "Puré de papa con pescado",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "Subir de peso",
    ingredientes: [
        "300 g de filete de pescado",
        "350 g de papa",
        "60 ml de leche",
        "10 g de mantequilla",
        "10 g de perejil fresco",
        "5 ml de aceite",
        "1/2 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
},
{
    id: 98,
    nombre: "Tortilla de queso y verduras",
    categoria: "Cena",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "3 huevos",
        "100 g de queso fresco",
        "150 g de zapallito",
        "80 g de pimiento",
        "5 ml de aceite",
        "1/4 cucharadita de sal",
        "1/4 cucharadita de pimienta"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 99,
    nombre: "Crema de zapallo con semillas",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "Subir de peso",
    ingredientes: [
        "400 g de zapallo",
        "125 ml de leche",
        "20 g de semillas de zapallo",
        "60 g de cebolla",
        "400 ml de agua",
        "10 ml de aceite",
        "1/2 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
    id: 100,
    nombre: "Sopa de fideos y pollo",
    categoria: "Cena",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "200 g de pechuga de pollo",
        "80 g de fideos secos",
        "100 g de zanahoria",
        "50 g de apio",
        "800 ml de caldo de pollo",
        "40 g de cebolla",
        "1/2 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
    id: 101,
    nombre: "Tostadas con ricota y fruta",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "2 rebanadas de pan integral (60 g)",
        "100 g de ricota",
        "150 g de fruta fresca picada"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 102,
    nombre: "Batido de palta y cacao",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "75 g de palta",
        "300 ml de leche",
        "10 g de cacao sin azúcar",
        "1 banana mediana (120 g)",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
{
    id: 103,
    nombre: "Yogur con frutos secos",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "250 g de yogur natural",
        "30 g de nueces",
        "15 g de pasas"
    ],
    imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
},
{
    id: 104,
    nombre: "Pan de banana casero",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "2 bananas medianas (240 g)",
        "1 huevo",
        "50 g de avena",
        "1/2 cucharadita de canela",
        "5 ml de aceite para el molde"
    ],
    imagen: "https://images.unsplash.com/photo-1632931057788-645c49bc0db5?auto=format&fit=crop&w=900&q=85"
},
{
    id: 105,
    nombre: "Batido de avena y dátiles",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "300 ml de leche",
        "60 g de avena",
        "30 g de dátiles sin carozo",
        "1/2 cucharadita de canela"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
{
    id: 106,
    nombre: "Licuado de papaya y yogur",
    categoria: "Bebida",
    origen: "Boliviana",
    nutricion: "Subir de peso",
    ingredientes: [
        "250 g de papaya",
        "250 g de yogur natural",
        "15 g de avena",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=700"
},
{
    id: 107,
    nombre: "Leche con banana y canela",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "300 ml de leche",
        "2 bananas medianas (240 g)",
        "1/2 cucharadita de canela",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
{
    id: 108,
    nombre: "Batido de frutilla y avena",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Subir de peso",
    ingredientes: [
        "300 ml de leche",
        "100 g de frutillas",
        "40 g de avena",
        "10 g de miel"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
{
    id: 109,
    nombre: "Tostada de hummus y pepino",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "2 rebanadas de pan integral (60 g)",
        "90 g de hummus",
        "80 g de pepino",
        "1/4 cucharadita de pimentón dulce (1 g)"
    ],
    imagen: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
},
{
    id: 110,
    nombre: "Pudín de chía con bebida vegetal",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "40 g de semillas de chía",
        "300 ml de bebida vegetal sin azúcar",
        "5 ml de esencia de vainilla",
        "100 g de frutillas"
    ],
    imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
},
{
    id: 111,
    nombre: "Revuelto de tofu y tomate",
    categoria: "Desayuno",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "240 g de tofu firme",
        "150 g de tomate",
        "60 g de espinaca",
        "1/2 cucharadita de cúrcuma (2 g)",
        "5 ml de aceite",
        "1/4 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
},
{
    id: 112,
    nombre: "Bowl de arroz y tofu",
    categoria: "Almuerzo",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "120 g de arroz crudo",
        "240 g de tofu firme",
        "100 g de zanahoria",
        "120 g de brócoli",
        "20 ml de salsa de soja",
        "400 ml de agua",
        "5 ml de aceite"
    ],
    imagen: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700"
},
{
    id: 113,
    nombre: "Ensalada de quinoa y garbanzos",
    categoria: "Almuerzo",
    origen: "Boliviana",
    nutricion: "Especial",
    ingredientes: [
        "90 g de quinoa cruda",
        "160 g de garbanzos cocidos",
        "100 g de pepino",
        "150 g de tomate",
        "20 ml de jugo de limón",
        "5 ml de aceite de oliva",
        "300 ml de agua"
    ],
    imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
},
{
    id: 114,
    nombre: "Pasta de lentejas con verduras",
    categoria: "Almuerzo",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "140 g de pasta seca de lentejas",
        "150 g de tomate",
        "150 g de zapallito",
        "10 g de albahaca fresca",
        "10 ml de aceite de oliva",
        "1/2 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
},
{
    id: 115,
    nombre: "Tacos de porotos negros",
    categoria: "Almuerzo",
    origen: "Boliviana",
    nutricion: "Especial",
    ingredientes: [
        "4 tortillas pequeñas de maíz (120 g)",
        "160 g de porotos negros cocidos",
        "120 g de tomate",
        "60 g de lechuga",
        "100 g de palta",
        "15 ml de jugo de limón",
        "1/4 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=700"
},
{
    id: 116,
    nombre: "Pastel de papa y soja texturizada",
    categoria: "Almuerzo",
    origen: "Boliviana",
    nutricion: "Especial",
    ingredientes: [
        "350 g de papa",
        "50 g de soja texturizada seca",
        "150 g de tomate",
        "80 g de cebolla",
        "150 ml de agua para hidratar la soja",
        "10 ml de aceite",
        "1/2 cucharadita de sal",
        "1/4 cucharadita de pimienta"
    ],
    imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
},
{
    id: 117,
    nombre: "Sopa de tofu y champiñones",
    categoria: "Cena",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "200 g de tofu firme",
        "100 g de champiñones",
        "20 g de cebolla de verdeo",
        "700 ml de caldo de verduras",
        "1 diente de ajo (5 g)",
        "5 ml de salsa de soja"
    ],
    imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
},
{
    id: 118,
    nombre: "Zapallo relleno de quinoa",
    categoria: "Cena",
    origen: "Boliviana",
    nutricion: "Especial",
    ingredientes: [
        "1/2 zapallo pequeño (500 g)",
        "90 g de quinoa cruda",
        "80 g de pimiento",
        "60 g de cebolla",
        "300 ml de agua",
        "10 ml de aceite",
        "1/2 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
},
{
    id: 119,
    nombre: "Hamburguesa de lentejas al horno",
    categoria: "Cena",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "200 g de lentejas cocidas",
        "30 g de avena",
        "2 dientes de ajo (10 g)",
        "10 g de perejil fresco",
        "20 g de cebolla",
        "5 ml de aceite",
        "1/2 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700"
},
{
    id: 120,
    nombre: "Ensalada de edamame y verduras",
    categoria: "Cena",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "100 g de edamame sin vaina",
        "100 g de pepino",
        "80 g de zanahoria",
        "100 g de repollo",
        "20 ml de jugo de limón",
        "5 ml de aceite de oliva",
        "1/4 cucharadita de sal"
    ],
    imagen: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
},
{
    id: 121,
    nombre: "Muffins de avena y manzana",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "100 g de avena",
        "1 manzana mediana (150 g)",
        "1 huevo",
        "60 ml de leche",
        "1/2 cucharadita de canela",
        "5 g de polvo de hornear"
    ],
    imagen: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=700"
},
{
    id: 122,
    nombre: "Hummus con bastones de verduras",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "160 g de garbanzos cocidos",
        "20 ml de jugo de limón",
        "15 g de tahini",
        "150 g de zanahoria",
        "150 g de pepino",
        "1 diente de ajo (5 g)",
        "20 ml de agua"
    ],
    imagen: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
},
{
    id: 123,
    nombre: "Fruta fresca con semillas",
    categoria: "Merienda",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "250 g de fruta de temporada picada",
        "20 g de semillas de zapallo"
    ],
    imagen: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=700"
},
{
    id: 124,
    nombre: "Licuado vegetal de mango",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "150 g de mango",
        "300 ml de bebida de avena sin azúcar",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=700"
},
{
    id: 125,
    nombre: "Agua de pepino y hierbabuena",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "150 g de pepino",
        "10 hojas de hierbabuena fresca",
        "500 ml de agua",
        "20 ml de jugo de limón",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=700"
},
{
    id: 126,
    nombre: "Batido de cacao y bebida de soja",
    categoria: "Bebida",
    origen: "Internacional",
    nutricion: "Especial",
    ingredientes: [
        "300 ml de bebida de soja sin azúcar",
        "10 g de cacao sin azúcar",
        "1 banana mediana (120 g)",
        "Hielo al gusto"
    ],
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
},
]


// ==========================================
// DISTRIBUCIÓN DE LAS 126 RECETAS
// 21 RECETAS POR SECCIÓN NUTRICIONAL
// ==========================================

const distribucionNutricional = {
  "General": [
    27, 47, 51, 53, 56, 60, 71,
    72, 73, 74, 78, 79, 85, 86,
    87, 89, 91, 92, 93, 95, 96
  ],

  "Deportista": [
    1, 4, 7, 13, 14, 15, 22,
    24, 25, 29, 36, 37, 38, 40,
    41, 43, 44, 54, 55, 61, 64
  ],

  "Diabetes": [
    2, 3, 9, 12, 16, 17, 26,
    42, 45, 48, 52, 58, 63, 66,
    68, 69, 75, 81, 82, 90, 94
  ],

  "Bajar de peso": [
    8, 10, 21, 30, 31, 32, 33,
    34, 46, 49, 50, 62, 65, 67,
    70, 76, 77, 80, 83, 84, 88
  ],

  "Subir de peso": [
    5, 6, 11, 19, 20, 23, 28,
    35, 39, 97, 98, 99, 100, 101,
    102, 103, 104, 105, 106, 107, 108
  ],

  "Especial": [
    18, 57, 59, 109, 110, 111, 112,
    113, 114, 115, 116, 117, 118,
    119, 120, 121, 122, 123, 124,
    125, 126
  ]
};

// Aplicar la distribución sin modificar los demás datos
Object.entries(distribucionNutricional).forEach(
  ([seccion, ids]) => {
    ids.forEach(id => {
      const receta = recetas.find(r => r.id === id);

      if (receta) {
        receta.nutricion = seccion;
      }
    });
  }
);

// Comprobar las cantidades
console.table(
  Object.entries(distribucionNutricional).map(
    ([seccion, ids]) => ({
      Seccion: seccion,
      Cantidad: ids.length
    })
  )
);


// ==========================================
// IMÁGENES SEGÚN CATEGORÍA
// ==========================================

const imagenPorCategoria = {
  Desayuno: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=700",
  Almuerzo: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  Cena: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
  Merienda: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700",
  Bebida: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=700"
};

// ==========================================
// PREPARACIONES ESPECÍFICAS POR RECETA
// ==========================================

const preparacionesPorId = {
  22: [
    "Calentar el arroz integral previamente cocido.",
    "Lavar y cortar la zanahoria y el pimiento en cubos pequeños. Cocinar el choclo hasta que esté tierno si aún está crudo.",
    "Mezclar el arroz con las verduras. Añadir limón y aceite de oliva, integrar y servir tibio."
  ],
  23: [
    "Lavar la espinaca, escurrirla y picarla. Cortar el queso fresco en cubos pequeños.",
    "Batir los huevos y mezclarlos con la espinaca y el queso.",
    "Verter la mezcla en una sartén antiadherente a fuego medio. Cocinar hasta que cuaje y doblar el omelette.",
    "Servir acompañado del tomate lavado y cortado."
  ],
  24: [
    "Precalentar el horno a 180 °C. Lavar el camote y cortarlo en trozos. Cortar la cebolla.",
    "Condimentar el pollo con ajo y orégano.",
    "Colocar el pollo, el camote y la cebolla en una fuente para horno.",
    "Hornear hasta que el pollo esté completamente cocido y el camote esté tierno."
  ],
  25: [
    "Revisar y lavar las lentejas. Picar la zanahoria, la cebolla y el tomate.",
    "Colocar las lentejas en una olla con agua suficiente y llevar a ebullición.",
    "Agregar la cebolla, la zanahoria y el tomate. Condimentar con comino.",
    "Cocinar a fuego medio hasta que las lentejas estén tiernas. Servir caliente."
  ],
  26: [
    "Lavar y desinfectar las hojas de lechuga y el tomate.",
    "Cortar el tomate y el queso fresco en trozos.",
    "Colocar la lechuga como base y distribuir encima el tomate y el queso.",
    "Añadir limón y orégano al gusto. Servir fresca."
  ],
  27: [
    "Lavar las verduras. Rallar la zanahoria y cortar el pimiento y la espinaca.",
    "Batir los huevos en un recipiente.",
    "Incorporar las verduras y mezclar.",
    "Verter en una sartén antiadherente y cocinar a fuego medio. Voltear con cuidado y terminar la cocción."
  ],
  28: [
    "Picar la cebolla y la zanahoria en cubos pequeños.",
    "Calentar una sartén y cocinar la cebolla y la zanahoria hasta que comiencen a ablandarse.",
    "Agregar las arvejas y el arroz cocido. Mezclar y calentar.",
    "Añadir el huevo batido y remover hasta que esté completamente cocido. Servir."
  ],
  29: [
    "Lavar, pelar y cortar las zanahorias y la papa. Picar la cebolla.",
    "Colocar las verduras en una olla y cubrir con agua o caldo.",
    "Cocinar a fuego medio hasta que todas las verduras estén blandas.",
    "Procesar cuidadosamente hasta obtener una crema homogénea. Calentar y servir."
  ],
  30: [
    "Lavar el durazno, retirar el carozo y cortarlo en cubos.",
    "Colocar el yogur natural en un recipiente.",
    "Agregar la avena y los trozos de durazno.",
    "Espolvorear canela, mezclar y servir."
  ],
  31: [
    "Precalentar el horno a 180 °C y preparar una bandeja para hornear.",
    "Aplastar la banana hasta formar un puré. Añadir el huevo y mezclar.",
    "Incorporar la avena y la canela hasta obtener una masa espesa.",
    "Formar pequeñas galletas sobre la bandeja y hornear hasta que estén firmes y ligeramente doradas."
  ],
  32: [
    "Lavar, pelar y cortar el mango, retirando el carozo.",
    "Colocar el mango y la leche en la licuadora.",
    "Agregar el agua y licuar hasta obtener una mezcla homogénea.",
    "Añadir hielo si se desea y servir."
  ],
  33: [
    "Lavar el pepino, el limón y las hojas de menta.",
    "Cortar el pepino en rodajas finas y exprimir el limón.",
    "Colocar el pepino, el jugo de limón y la menta en una jarra con agua.",
    "Dejar reposar unos minutos, agregar hielo y servir."
  ],
  34: [
    "Colocar la avena y la leche en una olla.",
    "Cocinar a fuego bajo, removiendo hasta que la avena comience a espesar.",
    "Agregar el plátano cortado y cocinar hasta que esté caliente y suave.",
    "Cocinar los huevos aparte hasta que estén completamente hechos y servir junto con la avena."
  ],
  35: [
    "Lavar y cortar el tomate y la lechuga. Cortar la palta.",
    "Cocinar el pavo completamente si está crudo; si está cocido, cortarlo en láminas.",
    "Colocar el pavo, el tomate, la lechuga y la palta sobre el pan integral.",
    "Cerrar el sándwich y servir."
  ],
  36: [
    "Cortar el pollo en trozos pequeños y picar el ajo.",
    "Cocinar el arroz hasta que esté tierno. Cocinar el brócoli al vapor o en agua hasta que conserve su textura.",
    "Cocinar el pollo en una sartén hasta que esté completamente hecho.",
    "Servir el pollo con el arroz y el brócoli."
  ],
  37: [
    "Cocinar la pasta integral en agua hirviendo siguiendo el tiempo indicado en el envase. Escurrir.",
    "Escurrir el atún si viene en conserva y desmenuzarlo.",
    "Picar el tomate y la cebolla. Cocinarlos brevemente en una sartén.",
    "Agregar el atún y la pasta. Mezclar, calentar y servir."
  ],
  38: [
    "Lavar la papa y cocinarla en agua hasta que esté tierna.",
    "Condimentar la carne magra y cocinarla a la plancha hasta alcanzar una cocción segura.",
    "Lavar y preparar la ensalada verde.",
    "Servir la carne con la papa cocida y la ensalada aliñada con limón."
  ],
  39: [
    "Separar las claras de los huevos y conservar un huevo entero.",
    "Lavar y picar la espinaca.",
    "Batir las claras, el huevo entero y la avena. Incorporar la espinaca.",
    "Cocinar la mezcla en una sartén antiadherente hasta que cuaje por ambos lados."
  ],
  40: [
    "Lavar la quinua varias veces y cocinarla en agua hasta que esté tierna. Escurrir si es necesario.",
    "Cocinar los huevos hasta el punto deseado.",
    "Lavar y cortar el tomate y el pepino. Cortar la palta.",
    "Colocar la quinua en un recipiente y distribuir encima los huevos y las verduras."
  ],
  41: [
    "Lavar, pelar y cortar el camote en trozos.",
    "Hervir el camote hasta que esté blando. Escurrir y aplastar hasta formar un puré.",
    "Agregar la leche poco a poco al puré y mezclar. Condimentar con pimienta.",
    "Cocinar la pechuga de pollo a la plancha hasta que esté completamente hecha. Servir con el puré."
  ],
  42: [
    "Lavar y cortar la zanahoria y el brócoli.",
    "Cocinar el arroz hasta que esté tierno.",
    "Condimentar el pescado con limón y cocinarlo a la plancha o al horno hasta que esté completamente hecho.",
    "Cocinar las verduras al vapor o en agua hasta que estén tiernas. Servir junto con el pescado y el arroz."
  ],
  43: [
    "Lavar, pelar y cortar la papa en rodajas finas. Picar la cebolla y el perejil.",
    "Cocinar ligeramente la papa en agua hasta que comience a ablandarse. Escurrir.",
    "Batir los huevos y mezclarlos con la papa, la cebolla y el perejil.",
    "Verter en un recipiente apto para horno y hornear a 180 °C hasta que el centro esté firme y la superficie dorada."
  ],
  44: [
    "Escurrir los garbanzos cocidos y el atún.",
    "Lavar y cortar el tomate y el pepino en cubos.",
    "Colocar los garbanzos, el atún y las verduras en un recipiente.",
    "Mezclar suavemente y servir."
  ],
  45: [
    "Mezclar la avena con el huevo y el yogur hasta obtener una preparación uniforme.",
    "Agregar canela al gusto.",
    "Calentar una sartén antiadherente y verter pequeñas porciones de la mezcla.",
    "Cocinar por ambos lados hasta que los panqueques estén firmes y dorados."
  ],
  46: [
    "Pelar y cortar la banana.",
    "Colocar la leche, la banana, el cacao y la avena en la licuadora.",
    "Licuar hasta que no queden grumos.",
    "Servir inmediatamente."
  ],
  47: [
    "Tostar las rebanadas de pan integral.",
    "Colocar la ricota en un recipiente y mezclarla para suavizar su textura.",
    "Distribuir la ricota sobre las tostadas.",
    "Añadir la miel por encima y servir."
  ],
  48: [
    "Colocar el yogur en un recipiente.",
    "Cortar la banana en rodajas.",
    "Agregar la granola y la banana sobre el yogur.",
    "Mezclar ligeramente y servir."
  ],
  49: [
    "Lavar las frutillas y retirar sus hojas.",
    "Colocar las frutillas, la leche y la avena en la licuadora.",
    "Licuar hasta obtener una mezcla homogénea.",
    "Agregar hielo si se desea y servir."
  ],
  50: [
    "Pelar el mango, retirar el carozo y cortar la pulpa.",
    "Colocar el mango, el yogur y el agua en la licuadora.",
    "Licuar hasta obtener una bebida cremosa.",
    "Servir fría."
  ],
  51: [
    "Lavar y cortar el tomate y la espinaca.",
    "Batir los huevos en un recipiente y añadir pimienta.",
    "Colocar los huevos en una sartén y cocinar a fuego medio, removiendo suavemente.",
    "Agregar el tomate y la espinaca. Continuar cocinando hasta que el huevo esté completamente hecho."
  ],
  52: [
    "Lavar las frutillas y cortarlas en trozos pequeños.",
    "Colocar el yogur natural sin azúcar en un recipiente.",
    "Agregar la chía y mezclar.",
    "Incorporar las frutillas y servir."
  ],
  53: [
    "Colocar la avena y la leche en una olla.",
    "Cocinar a fuego bajo, removiendo para evitar que se pegue.",
    "Cuando la avena espese, agregar las nueces picadas y la canela.",
    "Mezclar y servir caliente."
  ],
  54: [
    "Condimentar el pollo y cocinarlo a la plancha hasta que esté completamente cocido.",
    "Lavar y desinfectar la lechuga, el pepino y el tomate.",
    "Cortar las verduras y colocarlas en un recipiente.",
    "Servir el pollo junto con la ensalada y añadir limón."
  ],
  55: [
    "Condimentar el pescado con ajo.",
    "Cocinar la coliflor y la zanahoria al vapor hasta que estén tiernas.",
    "Cocinar el pescado al horno o a la plancha hasta que esté completamente hecho.",
    "Servir el pescado acompañado de las verduras."
  ],
  56: [
    "Condimentar la carne magra y cocinarla a la plancha hasta alcanzar una cocción segura.",
    "Lavar y cortar el repollo y el tomate.",
    "Mezclar las verduras y añadir limón.",
    "Servir la carne acompañada de la ensalada."
  ],
  57: [
    "Cortar el pollo en trozos pequeños. Lavar y cortar el zapallo, el apio y la zanahoria.",
    "Colocar agua en una olla y agregar el pollo.",
    "Cuando comience a cocinarse, incorporar las verduras.",
    "Cocinar hasta que el pollo esté completamente hecho y las verduras estén tiernas. Servir caliente."
  ],
  58: [
    "Lavar los zapallitos, cortarlos por la mitad y retirar parte de su pulpa para formar cavidades.",
    "Picar la pulpa retirada, el tomate y la cebolla.",
    "Cocinar las verduras en una sartén hasta que estén tiernas. Incorporar el queso fresco.",
    "Rellenar los zapallitos y hornear a 180 °C hasta que estén blandos."
  ],
  59: [
    "Cocinar los huevos en agua hasta que estén duros. Enfriar, pelar y cortar.",
    "Lavar y cortar la lechuga y el pepino.",
    "Cortar la palta y colocarla junto con los huevos y las verduras.",
    "Añadir limón y mezclar con cuidado antes de servir."
  ],
  60: [
    "Limpiar los champiñones y cortarlos en láminas. Picar la cebolla y el perejil.",
    "Batir los huevos en un recipiente.",
    "Cocinar los champiñones y la cebolla en una sartén hasta que estén tiernos.",
    "Agregar los huevos y cocinar a fuego medio hasta que cuajen. Añadir perejil y servir."
  ],
  61: [
    "Lavar y cortar el tomate en rodajas.",
    "Tostar el pan integral si se desea.",
    "Colocar el queso fresco sobre el pan.",
    "Añadir el tomate y servir."
  ],
  62: [
    "Lavar la berenjena y cortarla en rodajas o láminas.",
    "Cortar el pollo en trozos pequeños y picar el tomate y el ajo.",
    "Cocinar el pollo en una sartén hasta que esté completamente hecho. Añadir el tomate, el ajo y el orégano.",
    "Colocar la berenjena en una fuente, distribuir encima la preparación de pollo y hornear hasta que esté tierna."
  ],
  63: [
    "Escurrir el atún. Lavar los porotos verdes y retirar sus extremos si es necesario.",
    "Cocinar los porotos verdes en agua hasta que estén tiernos. Escurrir y dejar enfriar.",
    "Lavar y cortar el tomate.",
    "Mezclar los porotos verdes con el atún y el tomate. Añadir limón y servir."
  ],
  64: [
    "Lavar y separar la coliflor en ramitos. Picar la cebolla.",
    "Cocinar la coliflor y la cebolla en agua hasta que estén blandas.",
    "Procesar las verduras con parte del líquido de cocción hasta obtener una crema.",
    "Agregar la leche y la nuez moscada. Calentar sin dejar hervir intensamente y servir."
  ],
  65: [
    "Cocinar el pollo en agua o a la plancha hasta que esté completamente hecho. Dejar enfriar y desmenuzar.",
    "Lavar y desinfectar las hojas de lechuga. Cortar el pepino.",
    "Mezclar el pollo con el yogur natural.",
    "Distribuir el relleno sobre las hojas de lechuga, añadir pepino y enrollar."
  ],
  66: [
    "Lavar el pepino y cortarlo en rodajas o bastones.",
    "Cortar el queso fresco en cubos o láminas.",
    "Colocar el pepino y el queso en un plato.",
    "Espolvorear orégano y servir."
  ],
  67: [
    "Revisar las nueces y las almendras para retirar posibles restos de cáscara.",
    "Colocar los frutos secos en un recipiente pequeño.",
    "Servir como mezcla de merienda.",
    "Acompañar con agua."
  ],
  68: [
    "Colocar el huevo en una olla con agua y llevar a ebullición.",
    "Cocinar hasta que la clara y la yema estén firmes. Enfriar y pelar.",
    "Lavar los tomates cherry y cortarlos por la mitad.",
    "Servir el huevo con los tomates y añadir pimienta."
  ],
  69: [
    "Lavar las frutillas y retirar sus hojas.",
    "Exprimir el limón y colocar su jugo en una jarra.",
    "Licuar las frutillas con una parte del agua y mezclar con el resto del agua y el limón.",
    "Agregar hielo y servir sin azúcar."
  ],
  70: [
    "Lavar y cortar el tomate y la espinaca.",
    "Cocinar el huevo en agua o en una sartén hasta que esté completamente hecho.",
    "Tostar la rebanada de pan integral.",
    "Colocar el huevo y las verduras sobre el pan y servir."
  ],
  71: [
    "Lavar, pelar y cortar la papaya en cubos.",
    "Colocar el yogur natural en un recipiente.",
    "Agregar la papaya y mezclar suavemente.",
    "Espolvorear canela y servir."
  ],
  72: [
    "Colocar la avena y la leche descremada en una olla.",
    "Cocinar a fuego bajo, removiendo hasta que la avena se ablande.",
    "Lavar, retirar las semillas de la pera si corresponde y cortarla en cubos.",
    "Agregar la pera y la canela. Cocinar brevemente y servir."
  ],
  73: [
    "Lavar y desinfectar la lechuga, el tomate y el pepino.",
    "Cortar las verduras y colocarlas en un recipiente.",
    "Condimentar el pescado con limón y cocinarlo a la plancha hasta que esté completamente hecho.",
    "Servir el pescado acompañado de la ensalada."
  ],
  74: [
    "Cortar el pollo en tiras. Lavar y cortar el brócoli, la zanahoria y el pimiento.",
    "Cocinar el brócoli brevemente al vapor o en agua.",
    "Saltear el pollo en una sartén hasta que esté completamente cocido.",
    "Agregar las verduras y la salsa de soja reducida. Mezclar y cocinar unos minutos más."
  ],
  75: [
    "Si las lentejas no están cocidas, hervirlas hasta que estén tiernas y escurrirlas.",
    "Lavar y cortar el pepino y el tomate.",
    "Colocar las lentejas y las verduras en un recipiente.",
    "Agregar perejil picado y jugo de limón. Mezclar y servir."
  ],
  76: [
    "Cortar el pollo en trozos pequeños. Lavar y cortar el zapallo, el apio, la zanahoria y la cebolla.",
    "Colocar agua en una olla y agregar el pollo y la cebolla.",
    "Incorporar las demás verduras y cocinar a fuego medio.",
    "Verificar que el pollo esté completamente cocido y las verduras tiernas. Servir caliente."
  ],
  77: [
    "Lavar la berenjena, cortarla por la mitad y retirar parte de su pulpa.",
    "Cocinar la quinua previamente lavada hasta que esté tierna.",
    "Picar la pulpa de berenjena, el tomate y la cebolla. Cocinar en una sartén y mezclar con la quinua.",
    "Rellenar las mitades de berenjena y hornear a 180 °C hasta que estén tiernas."
  ],
  78: [
    "Escurrir el atún y reservar.",
    "Lavar y desinfectar la lechuga y la rúcula. Lavar y cortar el pepino.",
    "Colocar las hojas verdes y el pepino en un recipiente.",
    "Agregar el atún, añadir limón y mezclar suavemente."
  ],
  79: [
    "Lavar y cortar el tomate. Lavar y picar la albahaca.",
    "Batir el huevo y las claras con un poco de pimienta.",
    "Verter la mezcla en una sartén antiadherente y cocinar a fuego medio.",
    "Agregar el tomate y la albahaca. Doblar el omelette cuando el huevo esté cuajado y terminar la cocción."
  ],
  80: [
    "Lavar los frutos rojos y retirar las partes no comestibles.",
    "Colocar el yogur y los frutos rojos en la licuadora.",
    "Licuar hasta obtener una bebida homogénea.",
    "Agregar hielo si se desea y servir."
  ],
  81: [
    "Precalentar el horno a 180 °C. Lavar y cortar el zapallito, la zanahoria y la cebolla.",
    "Condimentar el pavo con romero.",
    "Colocar el pavo y las verduras en una fuente para horno.",
    "Hornear hasta que el pavo esté completamente cocido y las verduras estén tiernas."
  ],
  82: [
    "Escurrir los garbanzos cocidos.",
    "Lavar y cortar el pepino y el tomate.",
    "Mezclar los garbanzos con las verduras en un recipiente.",
    "Añadir perejil picado y jugo de limón. Mezclar y servir."
  ],
  83: [
    "Lavar y cortar los zapallitos, la papa y la cebolla.",
    "Colocar las verduras en una olla y cubrir con agua.",
    "Cocinar a fuego medio hasta que la papa y los zapallitos estén blandos.",
    "Procesar hasta obtener una sopa cremosa. Calentar y servir."
  ],
  84: [
    "Cortar el tofu en cubos pequeños. Limpiar y cortar los champiñones.",
    "Lavar y picar la espinaca y el ajo.",
    "Cocinar el ajo y los champiñones en una sartén. Agregar el tofu y desmenuzarlo ligeramente.",
    "Incorporar la espinaca y cocinar hasta que se reduzca. Mezclar y servir."
  ],
  85: [
    "Lavar la manzana, retirar las semillas y cortarla en cubos.",
    "Colocar el yogur natural en un recipiente.",
    "Agregar la manzana y mezclar.",
    "Espolvorear canela y servir."
  ],
  86: [
    "Lavar y pelar la zanahoria.",
    "Cortarla en bastones de tamaño similar.",
    "Colocar el hummus en un recipiente pequeño.",
    "Servir los bastones de zanahoria junto con el hummus."
  ],
  87: [
    "Preparar la gelatina sin azúcar siguiendo las instrucciones del envase.",
    "Refrigerar hasta que cuaje completamente.",
    "Lavar y cortar la fruta en trozos pequeños.",
    "Servir la gelatina acompañada de la fruta fresca."
  ],
  88: [
    "Lavar la naranja y las hojas de menta.",
    "Cortar la naranja en rodajas finas.",
    "Colocar la naranja y la menta en una jarra con agua.",
    "Dejar reposar para que el agua tome sabor. Agregar hielo y servir."
  ],
  89: [
    "Aplastar la banana hasta formar un puré.",
    "Agregar el huevo, la ricota y la avena. Mezclar hasta integrar.",
    "Calentar una sartén antiadherente y colocar pequeñas porciones de masa.",
    "Cocinar por ambos lados hasta que los panqueques estén firmes y dorados."
  ],
  90: [
    "Colocar la avena y la leche en una olla.",
    "Cocinar a fuego bajo, removiendo hasta que la avena espese.",
    "Agregar la mantequilla de maní y mezclar hasta integrar.",
    "Añadir la banana cortada en rodajas y servir."
  ],
  91: [
    "Cocinar los huevos en agua hasta que estén duros o prepararlos revueltos.",
    "Cortar los huevos y la palta. Lavar y cortar el tomate.",
    "Distribuir el huevo, la palta y el tomate sobre el pan integral.",
    "Cerrar el sándwich y servir."
  ],
  92: [
    "Cortar la carne en trozos pequeños. Lavar y picar la zanahoria.",
    "Cocinar el arroz hasta que esté tierno.",
    "Cocinar la carne en una sartén hasta que esté completamente hecha. Agregar la zanahoria y las arvejas.",
    "Mezclar con el arroz, calentar hasta que las verduras estén tiernas y servir."
  ],
  93: [
    "Cocinar la pasta en agua hirviendo según las instrucciones del envase. Escurrir.",
    "Cortar el pollo en trozos y cocinarlo en una sartén hasta que esté completamente hecho.",
    "Mezclar el yogur natural con la espinaca previamente lavada y picada.",
    "Agregar la salsa de yogur y espinaca al pollo y a la pasta. Calentar suavemente y servir."
  ],
  94: [
    "Lavar la quinua y cocinarla hasta que esté tierna.",
    "Calentar la leche en una olla y agregar la quinua cocida.",
    "Incorporar el choclo cocido y mezclar hasta obtener una preparación cremosa.",
    "Agregar el queso en trozos, remover hasta que se integre y servir."
  ],
  95: [
    "Precalentar el horno a 180 °C. Preparar las láminas de pasta según las instrucciones del envase.",
    "Lavar y picar la espinaca. Mezclarla con la ricota.",
    "Colocar una capa de pasta en una fuente, añadir tomate y parte de la mezcla de ricota y espinaca.",
    "Repetir las capas y hornear hasta que la pasta esté cocida y la superficie caliente."
  ],
  96: [
    "Precalentar el horno a 180 °C. Condimentar el pollo con ajo.",
    "Colocar el pollo en una fuente y hornear hasta que esté completamente cocido.",
    "Cocinar el arroz y preparar la zanahoria lavada y cortada.",
    "Servir el pollo acompañado del arroz y la zanahoria cocida."
  ],
  97: [
    "Lavar, pelar y cortar la papa. Cocinarla en agua hasta que esté blanda.",
    "Escurrir la papa y aplastarla. Agregar la leche poco a poco y mezclar hasta formar un puré.",
    "Condimentar el pescado y cocinarlo a la plancha o al horno hasta que esté completamente hecho.",
    "Añadir perejil al puré y servir junto con el pescado."
  ],
  98: [
    "Lavar y cortar el zapallito y el pimiento en trozos pequeños.",
    "Batir los huevos y agregar el queso cortado y las verduras.",
    "Verter la mezcla en una sartén antiadherente.",
    "Cocinar a fuego medio hasta que cuaje. Voltear con cuidado y terminar la cocción."
  ],
  99: [
    "Lavar, pelar y cortar el zapallo. Picar la cebolla.",
    "Cocinar el zapallo y la cebolla en agua hasta que estén blandos.",
    "Procesar las verduras con la leche hasta obtener una crema.",
    "Calentar suavemente, añadir las semillas y servir."
  ],
  100: [
    "Cortar el pollo en trozos pequeños. Lavar y cortar la zanahoria y el apio.",
    "Colocar el caldo en una olla y agregar el pollo.",
    "Añadir las verduras y cocinar hasta que el pollo esté casi hecho.",
    "Agregar los fideos y cocinar según el tiempo indicado en el envase. Servir caliente."
  ],
  101: [
    "Tostar las rebanadas de pan.",
    "Colocar la ricota en un recipiente y mezclar para suavizarla.",
    "Distribuir la ricota sobre las tostadas.",
    "Lavar y cortar la fruta. Colocarla encima y servir."
  ],
  102: [
    "Lavar la banana y retirar la cáscara. Cortar la palta y retirar su semilla y cáscara.",
    "Colocar la palta, la banana y la leche en la licuadora.",
    "Agregar el cacao y licuar hasta obtener una mezcla cremosa.",
    "Servir inmediatamente."
  ],
  103: [
    "Colocar el yogur en un recipiente.",
    "Picar las nueces en trozos pequeños.",
    "Agregar las nueces y las pasas al yogur.",
    "Mezclar y servir."
  ],
  104: [
    "Precalentar el horno a 180 °C y preparar un molde pequeño.",
    "Aplastar la banana y mezclarla con el huevo.",
    "Agregar la avena y la canela. Mezclar hasta integrar.",
    "Verter la mezcla en el molde y hornear hasta que esté firme y cocida en el centro."
  ],
  105: [
    "Retirar los carozos de los dátiles si los tienen.",
    "Colocar la leche, la avena y los dátiles en la licuadora.",
    "Agregar canela y licuar hasta obtener una bebida homogénea.",
    "Servir inmediatamente."
  ],
  106: [
    "Lavar, pelar y cortar la papaya en cubos.",
    "Colocar la papaya, el yogur y la avena en la licuadora.",
    "Licuar hasta obtener una mezcla cremosa.",
    "Servir fría."
  ],
  107: [
    "Pelar la banana y cortarla en trozos.",
    "Colocar la leche y la banana en la licuadora.",
    "Agregar canela y licuar hasta integrar.",
    "Añadir hielo si se desea y servir."
  ],
  108: [
    "Lavar las frutillas y retirar sus hojas.",
    "Colocar la leche, las frutillas y la avena en la licuadora.",
    "Licuar hasta obtener una bebida homogénea.",
    "Servir fría."
  ],
  109: [
    "Tostar la rebanada de pan integral.",
    "Lavar y cortar el pepino en rodajas finas.",
    "Untar el hummus sobre el pan.",
    "Distribuir el pepino encima y espolvorear pimentón. Servir."
  ],
  110: [
    "Colocar la chía y la bebida vegetal en un recipiente.",
    "Agregar unas gotas de vainilla y mezclar bien.",
    "Refrigerar durante varias horas, preferiblemente hasta que la chía absorba el líquido y forme un pudín.",
    "Lavar y cortar las frutillas. Colocarlas sobre el pudín y servir."
  ],
  111: [
    "Escurrir el tofu y desmenuzarlo con un tenedor.",
    "Lavar y cortar el tomate y la espinaca.",
    "Cocinar el tomate en una sartén y agregar el tofu y la cúrcuma.",
    "Incorporar la espinaca y cocinar hasta que se reduzca. Mezclar y servir."
  ],
  112: [
    "Cocinar el arroz hasta que esté tierno.",
    "Cortar el tofu en cubos y cocinarlo en una sartén hasta dorar ligeramente.",
    "Lavar y cortar la zanahoria y el brócoli. Cocinarlos al vapor o saltearlos hasta que estén tiernos.",
    "Servir el arroz con el tofu y las verduras. Añadir salsa de soja al gusto."
  ],
  113: [
    "Lavar la quinua varias veces y cocinarla en agua hasta que esté tierna. Escurrir.",
    "Escurrir los garbanzos cocidos.",
    "Lavar y cortar el pepino y el tomate en cubos.",
    "Mezclar la quinua, los garbanzos y las verduras. Añadir limón y servir."
  ],
  114: [
    "Cocinar la pasta de lentejas siguiendo las instrucciones del envase. Escurrir.",
    "Lavar y cortar el tomate y el zapallito.",
    "Cocinar las verduras en una sartén hasta que estén tiernas.",
    "Agregar la pasta y la albahaca picada. Mezclar y servir."
  ],
  115: [
    "Escurrir y calentar los porotos negros cocidos.",
    "Lavar y cortar el tomate y la lechuga. Cortar la palta.",
    "Calentar las tortillas de maíz en una sartén.",
    "Rellenar las tortillas con los porotos, el tomate, la lechuga y la palta. Servir."
  ],
  116: [
    "Hidratar la soja texturizada siguiendo las indicaciones del envase y escurrirla.",
    "Lavar, pelar y cocinar la papa en agua hasta que esté blanda. Aplastarla para formar un puré.",
    "Picar el tomate y la cebolla. Cocinarlos en una sartén y agregar la soja hidratada.",
    "Colocar la mezcla de soja en una fuente, cubrir con el puré de papa y hornear hasta calentar y dorar ligeramente."
  ],
  117: [
    "Cortar el tofu en cubos y limpiar los champiñones. Cortarlos en láminas.",
    "Calentar el caldo en una olla y agregar los champiñones.",
    "Incorporar el tofu y cocinar unos minutos hasta que esté caliente.",
    "Añadir la cebolla de verdeo picada y servir."
  ],
  118: [
    "Precalentar el horno a 180 °C. Lavar el zapallo, cortarlo y retirar las semillas.",
    "Hornear el zapallo hasta que comience a ablandarse.",
    "Lavar y cocinar la quinua. Picar el pimiento y la cebolla y cocinarlos en una sartén.",
    "Mezclar la quinua con las verduras, rellenar el zapallo y hornear hasta que esté tierno."
  ],
  119: [
    "Escurrir las lentejas cocidas y aplastarlas con un tenedor.",
    "Agregar la avena, el ajo picado y el perejil. Mezclar hasta obtener una masa que pueda moldearse.",
    "Formar hamburguesas y colocarlas en una bandeja para horno.",
    "Hornear a 180 °C, volteando con cuidado a mitad de cocción, hasta que estén firmes y doradas."
  ],
  120: [
    "Cocinar el edamame según las indicaciones del envase y dejar enfriar.",
    "Lavar y cortar el pepino, la zanahoria y el repollo.",
    "Colocar el edamame y las verduras en un recipiente.",
    "Añadir limón, mezclar y servir."
  ],
  121: [
    "Precalentar el horno a 180 °C y preparar moldes para muffins.",
    "Lavar la manzana, retirar las semillas y rallarla.",
    "Mezclar la avena, la manzana, el huevo y la canela.",
    "Distribuir la mezcla en los moldes y hornear hasta que los muffins estén firmes y cocidos en el centro."
  ],
  122: [
    "Escurrir los garbanzos cocidos y colocarlos en un recipiente.",
    "Agregar limón y tahini. Triturar hasta obtener una pasta cremosa, añadiendo un poco de agua si hace falta.",
    "Lavar, pelar y cortar la zanahoria y el pepino en bastones.",
    "Servir el hummus acompañado de los bastones de verduras."
  ],
  123: [
    "Lavar y desinfectar las frutas de temporada.",
    "Pelar y retirar semillas o carozos cuando corresponda.",
    "Cortar la fruta en trozos y colocarla en un recipiente.",
    "Agregar las semillas de zapallo y servir."
  ],
  124: [
    "Pelar el mango, retirar el carozo y cortar la pulpa.",
    "Colocar el mango y la bebida de avena en la licuadora.",
    "Licuar hasta obtener una mezcla homogénea.",
    "Agregar hielo si se desea y servir."
  ],
  125: [
    "Lavar el pepino, la hierbabuena y el limón.",
    "Cortar el pepino en rodajas y exprimir el limón.",
    "Colocar el pepino, la hierbabuena y el jugo de limón en una jarra con agua.",
    "Dejar reposar unos minutos, agregar hielo si se desea y servir."
  ],
  126: [
    "Pelar la banana y cortarla en trozos.",
    "Colocar la bebida de soja, la banana y el cacao en la licuadora.",
    "Licuar hasta obtener una mezcla uniforme.",
    "Servir inmediatamente."
  ]
};



// ==========================================
// COMPLETAR DATOS DE LAS RECETAS
// ==========================================

const tiempos = {
  Desayuno: "15 minutos",
  Almuerzo: "30 minutos",
  Cena: "25 minutos",
  Merienda: "10 minutos",
  Bebida: "8 minutos"
};

recetas.forEach(receta => {
  receta.imagen = receta.imagen || imagenPorCategoria[receta.categoria];

  receta.tiempo = receta.tiempo || tiempos[receta.categoria] || "15 minutos";

  // Conservar las preparaciones que ya existen.
  // Completar las recetas adicionales con sus instrucciones específicas.
  if (!receta.preparacion || receta.preparacion.length === 0) {
    receta.preparacion = preparacionesPorId[receta.id] || [
      "Preparar y lavar los ingredientes indicados.",
      "Realizar la preparación siguiendo el orden adecuado.",
      "Comprobar que los alimentos que requieren cocción estén completamente cocidos.",
      "Servir la preparación."
    ];
  }
});

/* ==========================================
   VALORES NUTRICIONALES ESTIMADOS
   Por porción. Valores aproximados.
   Orden: calorías, proteínas, carbohidratos,
   grasas y fibra.
========================================== */

const nutricionEstimada = {
  22: [310, 7, 55, 7, 6],
  23: [250, 19, 8, 16, 3],
  24: [380, 35, 42, 8, 6],
  25: [260, 15, 44, 3, 12],
  26: [140, 9, 8, 8, 2],
  27: [190, 14, 9, 12, 3],
  28: [340, 11, 60, 7, 6],
  29: [130, 3, 25, 3, 5],
  30: [220, 12, 32, 5, 4],
  31: [250, 9, 39, 7, 5],
  32: [180, 8, 32, 4, 3],
  33: [15, 0, 4, 0, 1],
  34: [520, 27, 65, 17, 9],
  35: [390, 30, 40, 12, 7],
  36: [480, 42, 55, 8, 6],
  37: [390, 32, 55, 5, 7],
  38: [420, 38, 42, 12, 6],
  39: [220, 22, 15, 8, 3],
  40: [520, 23, 55, 22, 9],
  41: [390, 40, 42, 8, 6],
  42: [420, 35, 55, 7, 5],
  43: [280, 13, 30, 12, 4],
  44: [280, 24, 35, 5, 8],
  45: [300, 17, 38, 9, 5],
  46: [300, 12, 50, 7, 6],
  47: [260, 13, 35, 8, 4],
  48: [320, 15, 48, 8, 5],
  49: [230, 11, 35, 5, 4],
  50: [210, 10, 35, 4, 3],

  51: [190, 14, 3, 13, 1],
  52: [170, 12, 12, 8, 5],
  53: [300, 12, 38, 11, 5],
  54: [280, 40, 10, 10, 3],
  55: [250, 32, 12, 8, 4],
  56: [280, 30, 12, 12, 4],
  57: [220, 25, 18, 6, 4],
  58: [180, 10, 18, 8, 4],
  59: [270, 14, 10, 19, 6],
  60: [190, 14, 3, 13, 1],
  61: [170, 10, 20, 6, 3],
  62: [260, 32, 15, 8, 5],
  63: [180, 18, 15, 5, 5],
  64: [120, 5, 12, 6, 3],
  65: [190, 25, 8, 7, 2],
  66: [110, 7, 8, 6, 2],
  67: [180, 5, 6, 16, 3],
  68: [100, 7, 2, 7, 1],
  69: [35, 1, 9, 0, 2],

  70: [190, 10, 20, 8, 4],
  71: [160, 9, 23, 3, 3],
  72: [250, 10, 43, 5, 6],
  73: [240, 32, 10, 8, 3],
  74: [260, 32, 18, 8, 5],
  75: [190, 11, 32, 2, 9],
  76: [180, 23, 12, 4, 3],
  77: [230, 9, 38, 5, 9],
  78: [150, 18, 8, 5, 3],
  79: [160, 16, 4, 9, 1],
  80: [170, 10, 25, 4, 4],
  81: [280, 32, 18, 8, 5],
  82: [220, 11, 34, 5, 8],
  83: [120, 3, 24, 2, 4],
  84: [170, 13, 9, 9, 4],
  85: [150, 6, 25, 3, 4],
  86: [130, 4, 18, 5, 5],
  87: [55, 2, 12, 0, 1],
  88: [20, 0, 5, 0, 1],

  89: [420, 22, 48, 16, 7],
  90: [430, 16, 58, 15, 9],
  91: [520, 23, 40, 29, 8],
  92: [520, 35, 60, 15, 5],
  93: [480, 42, 55, 10, 5],
  94: [420, 17, 55, 14, 5],
  95: [380, 18, 48, 13, 6],
  96: [470, 38, 55, 10, 4],
  97: [350, 34, 38, 8, 4],
  98: [320, 20, 10, 22, 3],
  99: [260, 7, 38, 9, 5],
  100: [250, 23, 30, 6, 3],
  101: [300, 13, 40, 10, 4],
  102: [350, 10, 35, 21, 7],
  103: [300, 13, 30, 15, 3],
  104: [260, 9, 42, 7, 5],
  105: [300, 11, 50, 7, 5],
  106: [280, 13, 43, 6, 4],
  107: [230, 9, 35, 6, 3],
  108: [250, 11, 38, 6, 5],

  109: [210, 7, 30, 8, 5],
  110: [250, 7, 25, 14, 10],
  111: [180, 16, 8, 10, 3],
  112: [430, 22, 65, 10, 6],
  113: [350, 14, 55, 8, 11],
  114: [330, 19, 52, 4, 10],
  115: [360, 13, 48, 13, 12],
  116: [340, 16, 48, 9, 8],
  117: [160, 13, 10, 8, 2],
  118: [280, 9, 48, 6, 8],
  119: [260, 16, 42, 4, 12],
  120: [170, 11, 23, 5, 7],
  121: [250, 8, 42, 6, 6],
  122: [220, 9, 30, 8, 7],
  123: [160, 4, 25, 6, 5],
  124: [190, 3, 36, 4, 3],
  125: [15, 0, 4, 0, 1],
  126: [180, 9, 20, 7, 3]
};

// Aplicar los valores a cada receta
recetas.forEach(receta => {
  const valores = nutricionEstimada[receta.id];

  if (valores) {
    receta.calorias = valores[0];
    receta.proteinas = valores[1];
    receta.carbohidratos = valores[2];
    receta.grasas = valores[3];
    receta.fibra = valores[4];
    receta.nutricionVerificada = false;
    receta.nutricionTipo = "estimada";
  }
});


// ==========================================
// MARCAR LOS DATOS NUTRICIONALES NO VERIFICADOS
// ==========================================

// Las primeras 21 recetas también contienen valores
// que todavía no han sido contrastados con una fuente nutricional.
recetas.forEach(receta => {
  if (receta.nutricionVerificada === undefined) {
    receta.nutricionVerificada = false;
  }
});

// ==========================================
// DISPONIBILIZAR LA BASE DE DATOS
// ==========================================

window.recetas = recetas;

console.log("Total de recetas cargadas:", recetas.length);

console.table(
  ["Desayuno", "Almuerzo", "Cena", "Merienda", "Bebida"].map(categoria => ({
    categoria,
    cantidad: recetas.filter(receta => receta.categoria === categoria).length
  }))
);


// ==========================================
// IMÁGENES CORREGIDAS
// ==========================================

const imagenesCorregidas = {
  44: "https://commons.wikimedia.org/wiki/Special:FilePath/Falso_conejo,_plato_tradicional_boliviano.jpg",

  32: "https://cdn.colombia.com/gastronomia/2012/09/19/tojori-1754.jpg",

  20: "https://2.bp.blogspot.com/-T_DKTze3MnA/WKPC0CfZrMI/AAAAAAAASDw/rLafNIBQcZocos87G0uIZLsnngsjE4yQgCLcB/s1600/TORTILLAS%2BDE%2BCHOCLO%2BCON%2BQUESO.jpg",

  53: "https://www.elpais.com.co/resizer/v2/5VGWAYKPHBFQHKUGLEZDXMIMBU.jpg?auth=9cae4ce3544ab42246c7d7408a4c9cd32410168ba9d4c6f11f085551d45a5eef&height=720&quality=75&smart=true&width=1280",

  52: "https://commons.wikimedia.org/wiki/Special:FilePath/Api_morado.jpg",

  68: "https://www.bupasalud.com/sites/default/files/styles/640_x_400/public/articulos/2024-09/fotos/canela-diabetes-1.jpg?itok=xDS3K8Kb",

  77: "https://losimperdonables.com/images/sono.jpg",

  // Duplicados: misma imagen para la misma receta
  89: "https://2.bp.blogspot.com/-T_DKTze3MnA/WKPC0CfZrMI/AAAAAAAASDw/rLafNIBQcZocos87G0uIZLsnngsjE4yQgCLcB/s1600/TORTILLAS%2BDE%2BCHOCLO%2BCON%2BQUESO.jpg",

  79: "https://commons.wikimedia.org/wiki/Special:FilePath/Api_morado.jpg"
};

// Aplicar imágenes por ID
recetas.forEach(receta => {
  if (imagenesCorregidas[receta.id]) {
    receta.imagen = imagenesCorregidas[receta.id];
  }
});
