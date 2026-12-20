ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-10.521865, 3.829758, -0.687939, 11.421420]);
var wms_layers = [];

var format_LimiteAdministrativedeDRENAlimite_de_region_0 = new ol.format.GeoJSON();
var features_LimiteAdministrativedeDRENAlimite_de_region_0 = format_LimiteAdministrativedeDRENAlimite_de_region_0.readFeatures(json_LimiteAdministrativedeDRENAlimite_de_region_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_LimiteAdministrativedeDRENAlimite_de_region_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteAdministrativedeDRENAlimite_de_region_0.addFeatures(features_LimiteAdministrativedeDRENAlimite_de_region_0);
var lyr_LimiteAdministrativedeDRENAlimite_de_region_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteAdministrativedeDRENAlimite_de_region_0, 
                style: style_LimiteAdministrativedeDRENAlimite_de_region_0,
                popuplayertitle: 'Limite Administrative de DRENA — limite_de_region',
                interactive: true,
    title: 'Limite Administrative de DRENA — limite_de_region<br />\
    <img src="styles/legend/LimiteAdministrativedeDRENAlimite_de_region_0_0.png" /> -35 - -20<br />\
    <img src="styles/legend/LimiteAdministrativedeDRENAlimite_de_region_0_1.png" /> -20 - -2<br />\
    <img src="styles/legend/LimiteAdministrativedeDRENAlimite_de_region_0_2.png" /> -2 - 2<br />\
    <img src="styles/legend/LimiteAdministrativedeDRENAlimite_de_region_0_3.png" /> 2 - 5<br />\
    <img src="styles/legend/LimiteAdministrativedeDRENAlimite_de_region_0_4.png" /> 5 - 35<br />' });

lyr_LimiteAdministrativedeDRENAlimite_de_region_0.setVisible(true);
var layersList = [lyr_LimiteAdministrativedeDRENAlimite_de_region_0];
lyr_LimiteAdministrativedeDRENAlimite_de_region_0.set('fieldAliases', {'fid': 'fid', 'CodDistric': 'CodDistric', 'NomDistric': 'NomDistric', 'DR': 'DR', 'CodReg': 'CodReg', 'NomReg': 'NomReg', 'Type': 'Type', 'Taux accès en eau_privé': 'Taux accès en eau_privé', 'Taux accès en eau_public': 'Taux accès en eau_public', 'Taux accès en eau': 'Taux accès en eau', 'Ecart_taux eau public_privé': 'Ecart_taux eau public_privé', 'Version finale DRENA BON_NomReg': 'Version finale DRENA BON_NomReg', 'Version finale DRENA BON_DRENA': 'Version finale DRENA BON_DRENA', 'Version finale DRENA BON_BESOIN_PRINCIPAL_SIM': 'Version finale DRENA BON_BESOIN_PRINCIPAL_SIM', 'Version finale DRENA BON_LONGITUDE_X': 'Version finale DRENA BON_LONGITUDE_X', 'Version finale DRENA BON_LATITUDE_Y': 'Version finale DRENA BON_LATITUDE_Y', 'Version finale DRENA BON_ECOLES_PUB_SIM': 'Version finale DRENA BON_ECOLES_PUB_SIM', 'Version finale DRENA BON_EAU_BASE_PUB_SIM': 'Version finale DRENA BON_EAU_BASE_PUB_SIM', 'Version finale DRENA BON_ECOLES_PRIV_SIM': 'Version finale DRENA BON_ECOLES_PRIV_SIM', 'Version finale DRENA BON_EAU_BASE_PRIV_SIM': 'Version finale DRENA BON_EAU_BASE_PRIV_SIM', 'Version finale DRENA BON_ECOLES_TOTAL_SIM': 'Version finale DRENA BON_ECOLES_TOTAL_SIM', 'Version finale DRENA BON_ECOLES_SANS_EAU_BASE_SIM': 'Version finale DRENA BON_ECOLES_SANS_EAU_BASE_SIM', 'Version finale DRENA BON_field_13': 'Version finale DRENA BON_field_13', 'Version finale DRENA BON_field_14': 'Version finale DRENA BON_field_14', 'Version finale DRENA BON_field_15': 'Version finale DRENA BON_field_15', 'Version finale DRENA BON_field_16': 'Version finale DRENA BON_field_16', });
lyr_LimiteAdministrativedeDRENAlimite_de_region_0.set('fieldImages', {'fid': 'TextEdit', 'CodDistric': 'TextEdit', 'NomDistric': 'TextEdit', 'DR': 'TextEdit', 'CodReg': 'TextEdit', 'NomReg': 'TextEdit', 'Type': 'TextEdit', 'Taux accès en eau_privé': 'TextEdit', 'Taux accès en eau_public': 'TextEdit', 'Taux accès en eau': 'TextEdit', 'Ecart_taux eau public_privé': 'TextEdit', 'Version finale DRENA BON_NomReg': 'TextEdit', 'Version finale DRENA BON_DRENA': 'TextEdit', 'Version finale DRENA BON_BESOIN_PRINCIPAL_SIM': 'TextEdit', 'Version finale DRENA BON_LONGITUDE_X': 'TextEdit', 'Version finale DRENA BON_LATITUDE_Y': 'TextEdit', 'Version finale DRENA BON_ECOLES_PUB_SIM': 'Range', 'Version finale DRENA BON_EAU_BASE_PUB_SIM': 'Range', 'Version finale DRENA BON_ECOLES_PRIV_SIM': 'Range', 'Version finale DRENA BON_EAU_BASE_PRIV_SIM': 'Range', 'Version finale DRENA BON_ECOLES_TOTAL_SIM': 'Range', 'Version finale DRENA BON_ECOLES_SANS_EAU_BASE_SIM': 'Range', 'Version finale DRENA BON_field_13': 'TextEdit', 'Version finale DRENA BON_field_14': 'TextEdit', 'Version finale DRENA BON_field_15': 'TextEdit', 'Version finale DRENA BON_field_16': 'TextEdit', });
lyr_LimiteAdministrativedeDRENAlimite_de_region_0.set('fieldLabels', {'fid': 'hidden field', 'CodDistric': 'hidden field', 'NomDistric': 'hidden field', 'DR': 'hidden field', 'CodReg': 'hidden field', 'NomReg': 'hidden field', 'Type': 'hidden field', 'Taux accès en eau_privé': 'hidden field', 'Taux accès en eau_public': 'hidden field', 'Taux accès en eau': 'hidden field', 'Ecart_taux eau public_privé': 'inline label - always visible', 'Version finale DRENA BON_NomReg': 'hidden field', 'Version finale DRENA BON_DRENA': 'hidden field', 'Version finale DRENA BON_BESOIN_PRINCIPAL_SIM': 'hidden field', 'Version finale DRENA BON_LONGITUDE_X': 'hidden field', 'Version finale DRENA BON_LATITUDE_Y': 'hidden field', 'Version finale DRENA BON_ECOLES_PUB_SIM': 'hidden field', 'Version finale DRENA BON_EAU_BASE_PUB_SIM': 'hidden field', 'Version finale DRENA BON_ECOLES_PRIV_SIM': 'hidden field', 'Version finale DRENA BON_EAU_BASE_PRIV_SIM': 'hidden field', 'Version finale DRENA BON_ECOLES_TOTAL_SIM': 'hidden field', 'Version finale DRENA BON_ECOLES_SANS_EAU_BASE_SIM': 'hidden field', 'Version finale DRENA BON_field_13': 'hidden field', 'Version finale DRENA BON_field_14': 'hidden field', 'Version finale DRENA BON_field_15': 'hidden field', 'Version finale DRENA BON_field_16': 'hidden field', });
lyr_LimiteAdministrativedeDRENAlimite_de_region_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});