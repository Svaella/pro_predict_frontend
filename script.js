async function estimarPrecio() {
  const datos = {
    area_constr: parseFloat(document.getElementById('areaConstruida').value) || 0,
    area_total: parseFloat(document.getElementById('areaTotal').value) || 0,
    dormitorios: parseInt(document.getElementById('dormitorios').value) || 0,
    banos: parseInt(document.getElementById('banos').value) || 0,
    cocheras: parseInt(document.getElementById('cocheras').value) || 0,
    antiguedad: parseInt(document.getElementById('antiguedad').value) || 0,
    tipo: document.getElementById('tipo').value,
    estado: document.getElementById('estado').value,
    provincia: document.getElementById('provincia').value,
    distrito: document.getElementById('distrito').value,
    piscina: document.getElementById('piscina').checked,
    gimnasio: document.getElementById('gimnasio').checked,
    sauna: document.getElementById('sauna').checked,
    jacuzzi: document.getElementById('jacuzzi').checked,
    sotano: document.getElementById('sotano').checked,
    closet: document.getElementById('closet').checked
  };

  const response = await fetch("https://web-production-a831.up.railway.app/predecir", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(datos)
  });

  const resultado = await response.json();
  document.getElementById("resultado").innerText =
    "Precio estimado: S/ " + resultado.precio_estimado.toLocaleString();
}


function cargarDistritos() {
  const provincia = document.getElementById("provincia").value;
  const distritoSelect = document.getElementById("distrito");

  const distritosPorProvincia = {
    "Ancash": ["Huaraz","Independencia","Chimbote","Casma","Carhuaz","NuevoChimbote","Tarica","Chiquian","ComandanteNoel"],
    "Apurimac": ["Abancay","Talavera"],
    "Arequipa": ["JoseLuisBustamanteYRivero","AltoSelvaAlegre","Yanahuara","Cayma","SamuelPastor","CerroColorado","Mejia","Arequipa","Camana","Paucarpata","Sachaca"],
    "Ayacucho": ["Huanta","Ayacucho"],
    "Cajamarca": ["Cajamarca","LosBaniosDelInca"],
    "Callao": ["Bellavista","Ventanilla","Callao","LaPerla","MiPeru","LaPunta","CarmenDeLaLeguaReynoso"],
    "Cusco": ["Pisac","Cusco","SanJeronimo","SanSebastian","Urubamba","Calca","Lamay"],
    "Huanuco": ["Huanuco","Amarilis","SantaMariaDelValle"],
    "Ica": ["ChinchaAlta","AltoLaran","Paracas","Ica","ChinchaBaja","Sunampe","Pisco","LosAquijes","ElCarmen"],
    "Junin": ["Huancayo","ElTambo","SanRamon"],
    "LaLibertad": ["Huanchaco","VictorLarcoHerrera","Trujillo","LaEsperanza","Moche","Laredo","ElPorvenir","Chepen","CasaGrande"],
    "Lambayeque": ["Chiclayo","Pimentel","Morrope","Lambayeque","Monsefu","Reque","LaVictoria","JoseLeonardoOrtiz"],
    "Lima": ["LaMolina","Lurigancho","Asia","SantiagoDeSurco","SanBorja","Lince","VillaElSalvador","Pachacamac","SanJuanDeMiraflores","JesusMaria","Carabayllo","Mala","Lurin","SanJuanDeLurigancho","Miraflores","SanMartinDePorres","SanIsidro","SanMiguel","Chorrillos","Cieneguilla","VillaMariaDelTriunfo","Chaclacayo","Brenia","CerroAzul","MagdalenaDelMar","Ate","LaVictoria","LosOlivos","PuentePiedra","SanLuis","PuebloLibre","Ancon","Comas","Barranco","SanAntonio","CercadoDeLima","SanBartolo","Surquillo","ElAgustino","Chilca","Rimac","Pucusana","SantaMariaDelMar","Huaral","SantaRosa","PuntaNegra","Quilmana","Caniete","Sayan","PuntaHermosa","Independencia","SantaAnita","Huaura","Lunahuana","SantaEulalia","Huacho","RicardoPalma","Aucallama","SantaCruzDeCocachacra","SantaCruzDeFlores","Barranca","Huarochiri","Antioquia","Canta","Paramonga","Coayllo","Matucana","SantaRosaDeQuives"],
    "Loreto": ["Iquitos","Nauta","Yurimaguas"],
    "MadreDeDios": ["Tambopata"],
    "Pasco": ["Oxapampa","VillaRica","Huancabamba"],
    "Piura": ["Piura","Castilla","Sullana","Colan","LosOrganos","Mancora","Parianias"],
    "Puno": ["Juliaca","Puno"],
    "SanMartin": ["Tarapoto","Calzada"],
    "Tacna": ["Tacna","Pocollay"],
    "Tumbes": ["Zorritos","Tumbes","CanoasDePuntaSal"],
    "Ucayali": ["Calleria","Yarinacocha"]
  };

  // Vaciar el select de distritos
  distritoSelect.innerHTML = '<option value="">Seleccione un distrito</option>';

  if (provincia && distritosPorProvincia[provincia]) {
    distritosPorProvincia[provincia].forEach(distrito => {
      const option = document.createElement("option");
      option.value = distrito;
      option.text = distrito;
      distritoSelect.appendChild(option);
    });
  }
}
