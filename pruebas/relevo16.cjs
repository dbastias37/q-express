'use strict';
// Alias para quienes siguen usando la entrada de pruebas de la v16.
module.exports=require('./relevo17.cjs');
if(require.main===module)module.exports(process.env.QX_EVIDENCIA||'evidencia');
