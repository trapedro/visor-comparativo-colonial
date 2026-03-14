
(function () {
  const APP_DATA = {
    mapConfig: {
      center: [-7.05, 37.36],
      zoom: 7.6
    },
    territories: [
      {
        id: 'hasta-regia',
        title: 'Territorio colonial de Hasta Regia',
        ancientName: 'Asta Regia / Hasta Regia',
        modernName: 'Mesas de Asta, Jerez de la Frontera',
        country: 'España',
        color: '#8d4f2c',
        subtitle: 'Campiña baja, marismas y corredor atlántico interior',
        chronology: 'Modelo comparativo centrado en época republicana e imperial temprana',
        description: 'Se propone un espacio de articulación territorial apoyado en una cabecera urbana, un corredor principal de comunicación y una constelación de enclaves satélite de perfil agrario, artesanal y logístico.',
        hypothesis: 'Hipótesis de lectura: territorio abierto a las llanuras del Guadalete y a las conexiones con los estuarios y rutas interiores de la campiña.',
        centralPlace: {
          name: 'Cabecera urbana de Hasta Regia',
          coordinates: [-6.172455, 36.787932]
        },
        metrics: {
          estimatedAreaKm2: 215,
          communicationAxisKm: 28,
          interpretedSites: 10
        },
        polygon: [
          [-6.305, 36.865], [-6.258, 36.908], [-6.165, 36.925], [-6.058, 36.898], [-6.008, 36.832],
          [-6.018, 36.736], [-6.094, 36.688], [-6.209, 36.692], [-6.286, 36.747], [-6.305, 36.865]
        ],
        mainRoad: {
          name: 'Eje principal hasta la campiña y el frente estuarino',
          coordinates: [
            [-6.286, 36.833], [-6.242, 36.819], [-6.205, 36.805], [-6.172455, 36.787932],
            [-6.128, 36.776], [-6.082, 36.764], [-6.035, 36.752]
          ]
        },
        sites: [
          { id: 'hasta-1', name: 'Sector del Salado', type: 'Vicus', description: 'Pequeño enclave de control del corredor húmedo y redistribución local.', coordinates: [-6.219, 36.845] },
          { id: 'hasta-2', name: 'Loma del Rosario', type: 'Villa romana', description: 'Unidad agraria vinculada a explotación cerealística y almacenamiento.', coordinates: [-6.145, 36.865] },
          { id: 'hasta-3', name: 'Pago de la Tiesa', type: 'Alfar', description: 'Área de producción cerámica para recipientes de uso doméstico y transporte.', coordinates: [-6.088, 36.824] },
          { id: 'hasta-4', name: 'Arroyo del Molino', type: 'Granja dispersa', description: 'Asentamiento secundario de vocación agropecuaria.', coordinates: [-6.236, 36.776] },
          { id: 'hasta-5', name: 'Cerro de la Palma', type: 'Torre de control', description: 'Punto elevado interpretado como control visual del territorio inmediato.', coordinates: [-6.117, 36.742] },
          { id: 'hasta-6', name: 'Vega del Carrascal', type: 'Villa romana', description: 'Complejo residencial-rústico asociado a tierras de cultivo.', coordinates: [-6.052, 36.785] },
          { id: 'hasta-7', name: 'Caño del Este', type: 'Embarcadero interior', description: 'Posible punto de tránsito en ambiente palustre y red de caños.', coordinates: [-6.025, 36.742] },
          { id: 'hasta-8', name: 'Cortijo de la Sierrezuela', type: 'Necrópolis', description: 'Área funeraria periférica asociada a la vía principal.', coordinates: [-6.188, 36.716] },
          { id: 'hasta-9', name: 'Majada de los Olivos', type: 'Vicus', description: 'Núcleo menor con función de articulación entre explotaciones rurales.', coordinates: [-6.269, 36.736] },
          { id: 'hasta-10', name: 'Llano de Casablanca', type: 'Área de almacenaje', description: 'Espacio de concentración de excedentes y tránsito terrestre.', coordinates: [-6.161, 36.913] }
        ]
      },
      {
        id: 'pax-iulia',
        title: 'Territorio colonial de Pax Iulia',
        ancientName: 'Pax Iulia / Pax Julia',
        modernName: 'Beja',
        country: 'Portugal',
        color: '#365f8d',
        subtitle: 'Altiplano del Baixo Alentejo y corredor viario interior',
        chronology: 'Modelo comparativo centrado en época republicana e imperial temprana',
        description: 'Se representa un territorio de colonización con centro urbano dominante, red viaria bien definida y periferia salpicada por establecimientos rurales, zonas artesanales y nodos de paso.',
        hypothesis: 'Hipótesis de lectura: articulación de una colonia interior con capacidad de irradiación sobre llanuras agrarias y cruces de comunicación del sur lusitano.',
        centralPlace: {
          name: 'Cabecera urbana de Pax Iulia',
          coordinates: [-7.883, 38.033]
        },
        metrics: {
          estimatedAreaKm2: 265,
          communicationAxisKm: 33,
          interpretedSites: 10
        },
        polygon: [
          [-8.030, 38.120], [-7.952, 38.182], [-7.846, 38.201], [-7.744, 38.171], [-7.695, 38.082],
          [-7.705, 37.968], [-7.779, 37.892], [-7.901, 37.879], [-7.995, 37.937], [-8.030, 38.120]
        ],
        mainRoad: {
          name: 'Eje principal hacia el interior alentejano',
          coordinates: [
            [-8.002, 38.112], [-7.958, 38.088], [-7.918, 38.061], [-7.883, 38.033],
            [-7.838, 38.008], [-7.792, 37.985], [-7.748, 37.959]
          ]
        },
        sites: [
          { id: 'pax-1', name: 'Vale de Pisões', type: 'Villa romana', description: 'Gran establecimiento rural con funciones residenciales y productivas.', coordinates: [-7.992, 37.973] },
          { id: 'pax-2', name: 'Monte do Outeiro', type: 'Vicus', description: 'Pequeño asentamiento de apoyo a la circulación y al poblamiento disperso.', coordinates: [-7.936, 38.146] },
          { id: 'pax-3', name: 'Herdade da Fonte Branca', type: 'Alfar', description: 'Posible foco de producción cerámica en ámbito de llanura agrícola.', coordinates: [-7.818, 38.161] },
          { id: 'pax-4', name: 'Ribeira de Nossa Senhora', type: 'Villa romana', description: 'Complejo agrario vinculado a suelos fértiles y captación de agua.', coordinates: [-7.761, 38.103] },
          { id: 'pax-5', name: 'Alto de São Gens', type: 'Torre de control', description: 'Elevación usada como hito de vigilancia del corredor principal.', coordinates: [-7.738, 38.021] },
          { id: 'pax-6', name: 'Monte das Oliveiras', type: 'Granja dispersa', description: 'Asentamiento menor relacionado con cultivos secos y ganado.', coordinates: [-7.824, 37.925] },
          { id: 'pax-7', name: 'Portela do Sul', type: 'Necrópolis', description: 'Área funeraria asociada al eje de salida meridional.', coordinates: [-7.912, 37.905] },
          { id: 'pax-8', name: 'Herdade do Moinho Velho', type: 'Área de almacenaje', description: 'Posible enclave logístico y de concentración de excedentes.', coordinates: [-8.002, 38.032] },
          { id: 'pax-9', name: 'Cerro da Atalaia', type: 'Vicus', description: 'Núcleo intermedio de articulación del poblamiento comarcal.', coordinates: [-7.868, 38.194] },
          { id: 'pax-10', name: 'Ribeira de Quintos', type: 'Santuario rural', description: 'Espacio de culto periférico integrado en el paisaje productivo.', coordinates: [-7.706, 37.954] }
        ]
      }
    ]
  };

  if (typeof ol === 'undefined') {
    document.getElementById('territory-details').innerHTML = '<strong>Error:</strong> no se ha cargado la librería de OpenLayers desde el CDN.';
    return;
  }

  const projectCoordinates = (coordinates) => coordinates.map((coord) => ol.proj.fromLonLat(coord));

  const polygonFeatures = [];
  const roadFeatures = [];
  const cityFeatures = [];
  const siteFeatures = [];

  APP_DATA.territories.forEach((territory) => {
    const polygonFeature = new ol.Feature({
      geometry: new ol.geom.Polygon([projectCoordinates(territory.polygon)]),
      id: territory.id,
      territoryId: territory.id,
      title: territory.title,
      ancientName: territory.ancientName,
      description: territory.description,
      featureType: 'territoryPolygon',
      color: territory.color
    });
    polygonFeatures.push(polygonFeature);

    const roadFeature = new ol.Feature({
      geometry: new ol.geom.LineString(projectCoordinates(territory.mainRoad.coordinates)),
      id: territory.id + '-road',
      territoryId: territory.id,
      title: territory.mainRoad.name,
      description: 'Hipótesis de vía principal de comunicación del territorio.',
      featureType: 'road',
      color: territory.color
    });
    roadFeatures.push(roadFeature);

    const cityFeature = new ol.Feature({
      geometry: new ol.geom.Point(ol.proj.fromLonLat(territory.centralPlace.coordinates)),
      id: territory.id + '-city',
      territoryId: territory.id,
      title: territory.centralPlace.name,
      ancientName: territory.ancientName,
      description: territory.modernName + '. Cabecera urbana utilizada como centro del modelo comparativo.',
      featureType: 'city',
      color: territory.color
    });
    cityFeatures.push(cityFeature);

    territory.sites.forEach((site) => {
      siteFeatures.push(
        new ol.Feature({
          geometry: new ol.geom.Point(ol.proj.fromLonLat(site.coordinates)),
          id: site.id,
          territoryId: territory.id,
          title: site.name,
          siteType: site.type,
          description: site.description,
          featureType: 'site',
          color: territory.color
        })
      );
    });
  });

  const polygonSource = new ol.source.Vector({ features: polygonFeatures });
  const roadSource = new ol.source.Vector({ features: roadFeatures });
  const citySource = new ol.source.Vector({ features: cityFeatures });
  const siteSource = new ol.source.Vector({ features: siteFeatures });

  let selectedTerritoryId = APP_DATA.territories[0].id;

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const bigint = parseInt(clean, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  const polygonLayer = new ol.layer.Vector({
    source: polygonSource,
    style: function (feature) {
      const active = feature.get('territoryId') === selectedTerritoryId;
      return new ol.style.Style({
        fill: new ol.style.Fill({
          color: active ? hexToRgba(feature.get('color'), 0.18) : hexToRgba(feature.get('color'), 0.08)
        }),
        stroke: new ol.style.Stroke({
          color: feature.get('color'),
          width: active ? 3 : 2,
          lineDash: [8, 6]
        })
      });
    }
  });

  const roadLayer = new ol.layer.Vector({
    source: roadSource,
    style: function (feature) {
      const active = feature.get('territoryId') === selectedTerritoryId;
      return new ol.style.Style({
        stroke: new ol.style.Stroke({
          color: feature.get('color'),
          width: active ? 5 : 3,
          lineDash: [14, 10],
          lineCap: 'round'
        })
      });
    }
  });

  const cityLayer = new ol.layer.Vector({
    source: citySource,
    style: function (feature) {
      const active = feature.get('territoryId') === selectedTerritoryId;
      return new ol.style.Style({
        image: new ol.style.Circle({
          radius: active ? 9 : 7,
          fill: new ol.style.Fill({ color: feature.get('color') }),
          stroke: new ol.style.Stroke({ color: '#ffffff', width: 3 })
        })
      });
    }
  });

  const siteLayer = new ol.layer.Vector({
    source: siteSource,
    style: function (feature) {
      const active = feature.get('territoryId') === selectedTerritoryId;
      return new ol.style.Style({
        image: new ol.style.Circle({
          radius: active ? 6 : 5,
          fill: new ol.style.Fill({ color: '#ffffff' }),
          stroke: new ol.style.Stroke({ color: feature.get('color'), width: active ? 3 : 2 })
        })
      });
    }
  });

  const map = new ol.Map({
    target: 'map',
    layers: [
      new ol.layer.Tile({ source: new ol.source.OSM() }),
      polygonLayer,
      roadLayer,
      cityLayer,
      siteLayer
    ],
    view: new ol.View({
      center: ol.proj.fromLonLat(APP_DATA.mapConfig.center),
      zoom: APP_DATA.mapConfig.zoom
    })
  });

  const popupContainer = document.getElementById('popup');
  const popupContent = document.getElementById('popup-content');
  const popupCloser = document.getElementById('popup-closer');

  const overlay = new ol.Overlay({
    element: popupContainer,
    autoPan: { animation: { duration: 250 } }
  });
  map.addOverlay(overlay);

  popupCloser.onclick = function () {
    overlay.setPosition(undefined);
    popupCloser.blur();
    return false;
  };

  function buildPopupMarkup(feature) {
    const featureType = feature.get('featureType');
    const label = featureType === 'territoryPolygon' ? 'Territorio' :
      featureType === 'road' ? 'Vía principal' :
      featureType === 'city' ? 'Cabecera urbana' :
      (feature.get('siteType') || 'Enclave');
    const subtitle = feature.get('ancientName') || '';

    return [
      '<div class="popup-block">',
      '<div class="popup-label">' + label + '</div>',
      '<strong>' + feature.get('title') + '</strong>',
      subtitle ? '<div class="popup-subtitle">' + subtitle + '</div>' : '',
      '<div class="popup-text">' + (feature.get('description') || '') + '</div>',
      '</div>'
    ].join('');
  }

  function countSiteTypes(sites) {
    return sites.reduce(function (acc, site) {
      acc[site.type] = (acc[site.type] || 0) + 1;
      return acc;
    }, {});
  }

  function renderTerritoryCards() {
    const container = document.getElementById('territories-list');
    container.innerHTML = '';

    APP_DATA.territories.forEach(function (territory) {
      const card = document.createElement('article');
      card.className = 'route-card';
      card.dataset.territoryId = territory.id;
      card.innerHTML = [
        '<div class="card-chip-row">',
        '<span class="route-badge" style="background:' + territory.color + '"></span>',
        '<span class="eyebrow-inline">' + territory.country + '</span>',
        '</div>',
        '<h3>' + territory.title + '</h3>',
        '<div class="muted">' + territory.subtitle + '</div>',
        '<div class="card-stats muted">' + territory.metrics.estimatedAreaKm2 + ' km² · ' + territory.metrics.interpretedSites + ' enclaves</div>'
      ].join('');
      card.addEventListener('click', function () { selectTerritory(territory.id); });
      container.appendChild(card);
    });
  }

  function updateActiveCard() {
    document.querySelectorAll('.route-card').forEach(function (card) {
      card.classList.toggle('is-active', card.dataset.territoryId === selectedTerritoryId);
    });
  }

  function renderDetails() {
    const territory = APP_DATA.territories.find(function (item) { return item.id === selectedTerritoryId; });
    const typeCounts = countSiteTypes(territory.sites);

    document.getElementById('territory-details').innerHTML = [
      '<div class="detail-stack">',
      '<div>',
      '<div class="eyebrow-inline">' + territory.country + '</div>',
      '<h3>' + territory.title + '</h3>',
      '<p class="muted"><strong>' + territory.ancientName + '</strong> · ' + territory.modernName + '</p>',
      '</div>',
      '<div class="details-grid">',
      '<div class="metric-card">Superficie estimada<strong>' + territory.metrics.estimatedAreaKm2 + ' km²</strong></div>',
      '<div class="metric-card">Eje viario<strong>' + territory.metrics.communicationAxisKm + ' km</strong></div>',
      '<div class="metric-card">Enclaves<strong>' + territory.metrics.interpretedSites + '</strong></div>',
      '<div class="metric-card">Cronología<strong>República / Alto Imperio</strong></div>',
      '</div>',
      '<p>' + territory.description + '</p>',
      '<p class="muted">' + territory.hypothesis + '</p>',
      '<p class="muted"><strong>Marco cronológico:</strong> ' + territory.chronology + '</p>',
      '<p class="muted"><strong>Cabecera:</strong> ' + territory.centralPlace.name + '</p>',
      '<p class="muted"><strong>Vía principal:</strong> ' + territory.mainRoad.name + '</p>',
      '<div>',
      '<h4>Distribución funcional</h4>',
      '<div class="tag-list">',
      Object.entries(typeCounts).map(function (entry) { return '<span class="tag">' + entry[0] + ': ' + entry[1] + '</span>'; }).join(''),
      '</div>',
      '</div>',
      '<div>',
      '<h4>Inventario sintético de enclaves</h4>',
      '<div class="stop-list">',
      territory.sites.map(function (site) {
        return '<div class="stop-item" style="border-left-color:' + territory.color + '">'
          + '<strong>' + site.name + '</strong>'
          + '<div class="muted">' + site.type + '</div>'
          + '<div class="muted">' + site.description + '</div>'
          + '</div>';
      }).join(''),
      '</div>',
      '</div>',
      '</div>'
    ].join('');
  }

  function selectTerritory(territoryId) {
    selectedTerritoryId = territoryId;
    polygonLayer.changed();
    roadLayer.changed();
    cityLayer.changed();
    siteLayer.changed();
    updateActiveCard();
    renderDetails();

    const feature = polygonFeatures.find(function (item) { return item.get('territoryId') === territoryId; });
    if (feature) {
      map.getView().fit(feature.getGeometry().getExtent(), {
        padding: [60, 60, 60, 60],
        maxZoom: 10,
        duration: 500
      });
    }
  }

  function resetOverview() {
    map.getView().animate({
      center: ol.proj.fromLonLat(APP_DATA.mapConfig.center),
      zoom: APP_DATA.mapConfig.zoom,
      duration: 600
    });
  }

  map.on('singleclick', function (event) {
    const feature = map.forEachFeatureAtPixel(event.pixel, function (item) { return item; });
    if (!feature) {
      overlay.setPosition(undefined);
      return;
    }

    const geometry = feature.getGeometry();
    let coordinate = event.coordinate;
    if (geometry && geometry.getType() === 'Point') {
      coordinate = geometry.getCoordinates();
    }

    popupContent.innerHTML = buildPopupMarkup(feature);
    overlay.setPosition(coordinate);
    selectTerritory(feature.get('territoryId'));
  });

  document.getElementById('btn-reset').addEventListener('click', resetOverview);

  renderTerritoryCards();
  selectTerritory(selectedTerritoryId);
})();
