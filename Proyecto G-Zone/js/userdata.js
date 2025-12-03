// ================================================
// Clase DatosUsuario
// Responsabilidad:
//  - Centralizar la información persistente de cada usuario: perfil,
//    biblioteca de juegos y órdenes de compra.
//  - Gestionar la lectura y escritura de estos datos en localStorage.
// Relación con el sistema:
//  - Es utilizada por el carrito de compras, la biblioteca y la página
//    de usuario para mantener sincronizados los datos.
// Nota para sustentación:
//  Aquí se puede explicar que se simula una pequeña "base de datos"
//  del lado del cliente usando localStorage.
// ================================================


class DatosUsuario {
 static load(){
   return JSON.parse(localStorage.getItem('gzone_users')||'{}');
 }
 static save(db){
   localStorage.setItem('gzone_users',JSON.stringify(db));
 }
 static ensureUser(email){
   const db=this.load();
   if(!db[email]) db[email]={profile:{name:'',avatar:'',bio:''}, library:[], orders:[]};
   this.save(db);
 }
 static addOrder(email,order){
   const db=this.load(); this.ensureUser(email);
   db[email].orders.push(order);
   this.save(db);
 }
 static addToLibrary(email,gameId){
   const db=this.load(); this.ensureUser(email);
   if(!db[email].library.includes(gameId)) db[email].library.push(gameId);
   this.save(db);
 }
}
