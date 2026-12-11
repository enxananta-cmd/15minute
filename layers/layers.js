var wms_layers = [];


        var lyr_ESRIGrayDark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (Dark)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Visualisasi_1 = new ol.format.GeoJSON();
var features_Visualisasi_1 = format_Visualisasi_1.readFeatures(json_Visualisasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Visualisasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Visualisasi_1.addFeatures(features_Visualisasi_1);
var lyr_Visualisasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Visualisasi_1, 
                style: style_Visualisasi_1,
                popuplayertitle: 'Visualisasi',
                interactive: true,
    title: 'Visualisasi<br />\
    <img src="styles/legend/Visualisasi_1_0.png" /> Sangat Rendah<br />\
    <img src="styles/legend/Visualisasi_1_1.png" /> Rendah<br />\
    <img src="styles/legend/Visualisasi_1_2.png" /> Sedang<br />\
    <img src="styles/legend/Visualisasi_1_3.png" /> Tinggi<br />\
    <img src="styles/legend/Visualisasi_1_4.png" /> Sangat Tinggi<br />' });
var format_Centroids_2 = new ol.format.GeoJSON();
var features_Centroids_2 = format_Centroids_2.readFeatures(json_Centroids_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centroids_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centroids_2.addFeatures(features_Centroids_2);
var lyr_Centroids_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centroids_2, 
                style: style_Centroids_2,
                popuplayertitle: 'Centroids',
                interactive: false,
                title: '<img src="styles/legend/Centroids_2.png" /> Centroids'
            });
var format_Titik_Sosialintersection_3 = new ol.format.GeoJSON();
var features_Titik_Sosialintersection_3 = format_Titik_Sosialintersection_3.readFeatures(json_Titik_Sosialintersection_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_Sosialintersection_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_Sosialintersection_3.addFeatures(features_Titik_Sosialintersection_3);
var lyr_Titik_Sosialintersection_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_Sosialintersection_3, 
                style: style_Titik_Sosialintersection_3,
                popuplayertitle: 'Titik_Sosial — intersection',
                interactive: false,
    title: 'Titik_Sosial — intersection<br />\
    <img src="styles/legend/Titik_Sosialintersection_3_0.png" /> Caring<br />\
    <img src="styles/legend/Titik_Sosialintersection_3_1.png" /> Enjoying<br />\
    <img src="styles/legend/Titik_Sosialintersection_3_2.png" /> Learning<br />\
    <img src="styles/legend/Titik_Sosialintersection_3_3.png" /> Living<br />\
    <img src="styles/legend/Titik_Sosialintersection_3_4.png" /> Supplying<br />\
    <img src="styles/legend/Titik_Sosialintersection_3_5.png" /> Working<br />' });

lyr_ESRIGrayDark_0.setVisible(true);lyr_Visualisasi_1.setVisible(true);lyr_Centroids_2.setVisible(true);lyr_Titik_Sosialintersection_3.setVisible(true);
var layersList = [lyr_ESRIGrayDark_0,lyr_Visualisasi_1,lyr_Centroids_2,lyr_Titik_Sosialintersection_3];
lyr_Visualisasi_1.set('fieldAliases', {'fid': 'fid', 'N_Caring': 'N_Caring', 'N_Enjoying': 'N_Enjoying', 'N_Learning': 'N_Learning', 'N_Living': 'N_Living', 'N_Supplyin': 'N_Supplyin', 'N_Working': 'N_Working', 'B_Carring': 'B_Carring', 'B_Enjoying': 'B_Enjoying', 'B_Learning': 'B_Learning', 'B_Living': 'B_Living', 'B_Supply': 'B_Supply', 'B_Working': 'B_Working', 'Value': 'Value', 'Rating': 'Rating', 'Class': 'Class', 'KEL': 'KEL', });
lyr_Centroids_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'PROVINSI': 'PROVINSI', 'KABUPATEN': 'KABUPATEN', 'KECAMATAN': 'KECAMATAN', 'DESA': 'DESA', 'SUMBER': 'SUMBER', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Titik_Sosialintersection_3.set('fieldAliases', {'fid': 'fid', 'SOCIAL_FUNCTION': 'SOCIAL_FUNCTION', 'DESA': 'DESA', });
lyr_Visualisasi_1.set('fieldImages', {'fid': 'TextEdit', 'N_Caring': 'TextEdit', 'N_Enjoying': 'TextEdit', 'N_Learning': 'TextEdit', 'N_Living': 'TextEdit', 'N_Supplyin': 'TextEdit', 'N_Working': 'TextEdit', 'B_Carring': 'TextEdit', 'B_Enjoying': 'TextEdit', 'B_Learning': 'TextEdit', 'B_Living': 'TextEdit', 'B_Supply': 'TextEdit', 'B_Working': 'TextEdit', 'Value': 'TextEdit', 'Rating': 'TextEdit', 'Class': 'TextEdit', 'KEL': '', });
lyr_Centroids_2.set('fieldImages', {'fid': '', 'OBJECTID': 'TextEdit', 'PROVINSI': 'TextEdit', 'KABUPATEN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'DESA': 'TextEdit', 'SUMBER': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Titik_Sosialintersection_3.set('fieldImages', {'fid': 'TextEdit', 'SOCIAL_FUNCTION': 'TextEdit', 'DESA': 'TextEdit', });
lyr_Visualisasi_1.set('fieldLabels', {'fid': 'hidden field', 'N_Caring': 'hidden field', 'N_Enjoying': 'hidden field', 'N_Learning': 'hidden field', 'N_Living': 'hidden field', 'N_Supplyin': 'hidden field', 'N_Working': 'hidden field', 'B_Carring': 'inline label - visible with data', 'B_Enjoying': 'inline label - visible with data', 'B_Learning': 'hidden field', 'B_Living': 'inline label - visible with data', 'B_Supply': 'inline label - visible with data', 'B_Working': 'inline label - visible with data', 'Value': 'hidden field', 'Rating': 'header label - visible with data', 'Class': 'header label - visible with data', 'KEL': 'inline label - visible with data', });
lyr_Centroids_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'PROVINSI': 'no label', 'KABUPATEN': 'no label', 'KECAMATAN': 'no label', 'DESA': 'no label', 'SUMBER': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Titik_Sosialintersection_3.set('fieldLabels', {'fid': 'no label', 'SOCIAL_FUNCTION': 'no label', 'DESA': 'no label', });
lyr_Titik_Sosialintersection_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});