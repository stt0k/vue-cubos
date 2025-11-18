import axios from "axios";
import Global from "../Global.js";

export class ServiceCubos {
  async getToken(user) {
    const request = "api/Manage/Login";
    const url = Global.URL_AUTH + request;
    const response = await axios.post(url, user);
    return response.data.response;
  }

  async getCubos() {
    const request = "api/cubos";
    const url = Global.URL_AUTH + request;
    const response = await axios.get(url);
    return response.data;
  }

  async getPerfil() {
    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };
    const request = "api/manage/perfilusuario";
    const url = Global.URL_AUTH + request;
    const response = await axios.get(url, { headers });
    return response.data;
  }

  async getCompras() {
    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };
    const request = "api/compra/comprasusuario";
    const url = Global.URL_AUTH + request;
    const response = await axios.get(url, { headers });
    return response.data;
  }

  async createCompra(compra) {
    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };
    const request = "api/compra/insertarpedido/" + compra;
    const url = Global.URL_AUTH + request;
    const response = await axios.post(url, null, { headers });
    return response.data;
  }

  async getMarcas() {
    const request = "api/cubos/marcas";
    const url = Global.URL_AUTH + request;
    const response = await axios.get(url);
    return response.data;
  }

  async getCuboByMarca(id) {
    const request = `api/cubos/cubosmarca/${id}`;
    const url = Global.URL_AUTH + request;
    const response = await axios.get(url);
    return response.data;
  }

  isAuthenticated() {
    const token = localStorage.getItem("token");
    return !!token;
  }

  logout() {
    localStorage.removeItem("token");
  }
}

// Exportar una instancia del servicio
export const serviceCubos = new ServiceCubos();

export default serviceCubos;
