ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([9717205.705165, 2548151.010435, 9721150.009320, 2550893.157373]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IITKGBBUILDINGS_1 = new ol.format.GeoJSON();
var features_IITKGBBUILDINGS_1 = format_IITKGBBUILDINGS_1.readFeatures(json_IITKGBBUILDINGS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IITKGBBUILDINGS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IITKGBBUILDINGS_1.addFeatures(features_IITKGBBUILDINGS_1);
var lyr_IITKGBBUILDINGS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IITKGBBUILDINGS_1, 
                style: style_IITKGBBUILDINGS_1,
                popuplayertitle: 'IIT KGB BUILDINGS',
                interactive: true,
                title: '<img src="styles/legend/IITKGBBUILDINGS_1.png" /> IIT KGB BUILDINGS'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_IITKGBBUILDINGS_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IITKGBBUILDINGS_1];
lyr_IITKGBBUILDINGS_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_IITKGBBUILDINGS_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_IITKGBBUILDINGS_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_IITKGBBUILDINGS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});