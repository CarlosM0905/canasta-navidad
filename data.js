// Precios en céntimos, tomados de vega.pe el 23/12/2026.
// Cada producto: id, grupo, para qué sirve, cantidad inicial y opciones [foto, nombre, tamaño, precio, nota].
// La primera opción es la elegida; las demás son reemplazos.
const LIMITE = 18000;
const PRODUCTOS = [
 {id:'arroz',g:'Abarrotes',n:'Arroz',q:1,o:[[163675,'Arroz extra Vega','2 bolsas de 750 g',680],[163676,'Arroz superior Vega','2 bolsas de 750 g',600],[163674,'Arroz extra añejo Vega','2 bolsas de 750 g',780],[165560,'Arroz extra Costeño','2 bolsas de 750 g',900],[155610,'Arroz extra Faraón','2 bolsas de 750 g',900]]},
 {id:'azucar',g:'Abarrotes',n:'Azúcar',q:2,o:[[169950,'Azúcar rubia Vega','1 kg',450],[169567,'Azúcar rubia Timonel','1 kg',470],[164939,'Azúcar rubia Cartavio','1 kg',520]]},
 {id:'aceite',g:'Abarrotes',n:'Aceite',q:2,o:[[169965,'Aceite de soya Vega','900 ml',610],[163611,'Aceite de soya Timonel','900 ml',640],[163340,'Aceite vegetal Deleite','900 ml',780],[161081,'Aceite vegetal Cocinero','900 ml',850],[161102,'Aceite Primor Clásico','900 ml',870]]},
 {id:'atun',g:'Abarrotes',n:'Atún',q:4,o:[[177748,'Trozos de atún Vega','140 g',460],[170806,'Grated de atún Vega','150 g',340,'Desmenuzado'],[170351,'Grated de atún Timonel','150 g',350,'Desmenuzado'],[171977,'Filete de atún Vega','150 g',490],[161526,'Trozos de atún Primor','140 g',550],[166515,'Trozos de atún Gloria','140 g',560]]},
 {id:'tallarin',g:'Abarrotes',n:'Tallarín',q:3,o:[[160024,'Tallarín Vega','500 g',230],[160681,'Tallarín Benoti','500 g',260],[169816,'Tallarín Grano de Oro','500 g',270],[166525,'Tallarín Anita','500 g',280],[177301,'Spaghetti Molitalia','500 g',300]]},
 {id:'cabello',g:'Abarrotes',n:'Cabello de ángel',q:2,o:[[157250,'Cabello de ángel Benoti','250 g',140,'Para el arroz árabe'],[166518,'Cabello de ángel Anita','250 g',140],[158177,'Cabello de ángel Molitalia','250 g',170],[171648,'Cabello de ángel Don Vittorio','250 g',180]]},
 {id:'lenteja',g:'Abarrotes',n:'Lenteja',q:1,o:[[160473,'Lenteja Vega','500 g',450],[167227,'Lenteja Vega','400 g',380],[160474,'Lenteja bebé Vega','500 g',480],[155452,'Lenteja Timonel','500 g',490],[155446,'Garbanzo Vega','500 g',440]]},
 {id:'arveja',g:'Abarrotes',n:'Arveja partida',q:1,o:[[155436,'Arveja Vega','500 g',330],[167209,'Arveja Vega','400 g',280],[160475,'Arveja Timonel','500 g',370],[165812,'Arveja partida Vallenorte','500 g',390]]},
 {id:'leche',g:'Desayuno',n:'Leche',q:6,o:[[168971,'Leche Gloria entera','390 g',420],[177527,'Leche Gloria Niños con miel','390 g',430],[166752,'Ideal Amanecer','390 g',350,'Mezcla láctea, no es leche pura'],[161106,'Ideal Cremosita','390 g',400,'Mezcla láctea, no es leche pura'],[167019,'Bonlé Familiar','390 g',300,'Mezcla láctea, no es leche pura']]},
 {id:'avena',g:'Desayuno',n:'Avena',q:1,o:[[156804,'Avena Grano de Oro','1 kg',920],[167314,'Avena Timonel','900 g',800],[160872,'Avena 3 Ositos Premium','900 g',980],[156815,'Avena Quaker','500 g',640],[177780,'Avena integral Grano de Oro','500 g',540]]},
 {id:'mermelada',g:'Desayuno',n:'Mermelada',q:1,o:[[167328,'Mermelada Gloria fresa','Pote 310 g',680],[178060,'Mermelada Timonel fresa','Pote 320 g',540],[162540,'Mermelada Timonel fresa','Vaso 320 g',570],[167329,'Mermelada Gloria fresa','Vaso 290 g',590]]},
 {id:'mantequilla',g:'Desayuno',n:'Mantequilla',q:1,o:[[165838,'Mantequilla Gloria con sal','Barra 180 g',1000],[176586,'Mantequilla Laive con sal','Barra 180 g',990],[158659,'Mantequilla Laive con sal','Barra 100 g',800],[160125,'Margarina Laive Swiss','Barra 200 g',540,'Es margarina'],[158662,'Margarina Manty','Pote 300 g',600,'Es margarina']]},
 {id:'mayonesa',g:'Cena',n:'Mayonesa',q:1,o:[[171622,'Mayonesa Alacena','475 g',1230,'Para la ensalada rusa'],[171623,'Mayonesa Alacena','235 g',750],[171621,'Mayonesa Alacena','850 g',1670]]},
 {id:'vinagre',g:'Cena',n:'Vinagre',q:1,o:[[163064,'Vinagre tinto Timonel','500 g',260],[163063,'Vinagre blanco Timonel','500 g',260],[159069,'Vinagre tinto Venturo','600 ml',530]]},
 {id:'pimienta',g:'Cena',n:'Pimienta',q:1,o:[[165099,'Pimienta molida Kariño','Sobre 5 g',70],[168292,'Pimienta molida Vega','Sobre 8 g',90],[170616,'Pimienta molida Lopesa','Sobre 20 g',200]]},
 {id:'comino',g:'Cena',n:'Comino',q:1,o:[[165107,'Comino molido Kariño','Sobre 5 g',70],[169432,'Comino molido Vega','Bolsa 8 g',90],[170385,'Comino molido Lopesa','Sobre 25 g',200]]},
 {id:'chocolate',g:'Cena',n:'Chocolate para taza',q:1,o:[[170118,'Chocolate para taza Vega','6 tabletas de 90 g',780],[170121,'Chocolate para taza Vega','3 tabletas de 90 g',450],[168878,'Chocolate para taza Timonel','3 tabletas de 90 g',510],[170119,'Chocolate para taza Vega','12 tabletas de 90 g',1440]]},
 {id:'canela',g:'Cena',n:'Canela',q:1,o:[[165104,'Canela entera Kariño','Sobre 3 g',90],[165105,'Canela molida Kariño','Sobre 4 g',80],[170629,'Canela entera Lopesa','Sobre 8 g',300]]},
 {id:'clavo',g:'Cena',n:'Clavo de olor',q:1,o:[[165106,'Clavo de olor Kariño','Sobre 4 g',70],[170371,'Clavo de olor Lopesa','Sobre 8 g',300]]},
 {id:'durazno',g:'Dulces y galletas',n:'Duraznos',q:2,o:[[169951,'Duraznos en mitades Vega','820 g',590],[177525,'Duraznos en mitades Timonel','820 g',700],[180206,'Duraznos en almíbar Arica','820 g',850]]},
 {id:'condensada',g:'Dulces y galletas',n:'Leche condensada',q:1,o:[[158576,'Leche condensada Gloria','393 g',630],[165997,'Leche condensada Nestlé','393 g',690],[170318,'Bonlé azucarado con leche','397 g',550,'Alimento azucarado, no es condensada pura']]},
 {id:'gelatina',g:'Dulces y galletas',n:'Gelatina',q:2,o:[[160483,'Gelatina Timonel fresa','150 g',330],[160485,'Gelatina Timonel piña','150 g',330],[166764,'Gelatina Timonel naranja','150 g',330],[166126,'Gelatina Umsha limón','120 g',350],[166195,'Gelatina Universal cereza','130 g',380]]},
 {id:'navidad',g:'Dulces y galletas',n:'Galletas navideñas',q:1,o:[[179455,'Colombina Feliz Navidad','Surtido 220 g',680],[170364,'Bon o Bon vainilla','6 paquetes de 36 g',600],[157311,'Field vainilla','6 paquetes de 37 g',590]]},
 {id:'vainilla',g:'Dulces y galletas',n:'Galletas de vainilla',q:1,o:[[166020,'San Jorge vainilla Gourmet','250 g',380],[157311,'Field vainilla','6 paquetes de 37 g',590],[170364,'Bon o Bon vainilla','6 paquetes de 36 g',600]]},
 {id:'soda',g:'Dulces y galletas',n:'Galletas soda',q:1,o:[[159464,'San Jorge Soda Gourmet','250 g',390],[171529,'Costa Soda Line','6 paquetes de 40 g',440],[170558,'Soda V Original','6 paquetes de 35 g',480],[159465,'San Jorge Soda','7 paquetes',550]]},
 {id:'x-tableta',g:'Por si sobra saldo',n:'Otra tableta de chocolate',q:0,o:[[170116,'Chocolate para taza Vega','1 tableta de 90 g',150],[161732,'Chocolate para taza Timonel','1 tableta de 90 g',170]]},
 {id:'x-garbanzo',g:'Por si sobra saldo',n:'Garbanzo',q:0,o:[[167221,'Garbanzo Vega','400 g',380],[155446,'Garbanzo Vega','500 g',440]]},
 {id:'x-coctel',g:'Por si sobra saldo',n:'Cóctel de frutas',q:0,o:[[159416,'Cóctel de frutas Timonel','820 g',1080]]}
];
// Qué sacar primero si la cuenta se pasa.
const PRESCINDIBLES = ['gelatina','condensada','soda','navidad','mermelada','durazno'];
if (typeof module !== 'undefined') module.exports = {PRODUCTOS, LIMITE};
