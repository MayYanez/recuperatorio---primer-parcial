import * as service from "../services/plantas.services.js";
import * as views from "../views/plantas.views.js";

export function getPlantasHome(req, res) {
  service.getPlantas().then((plantas) => {
    res.send(views.createPlantasListPage(plantas));
  })
}

export function getPlantasByIdHome(req, res) {
  const id = req.params.id;
  service.getPlantasById(id).then((planta) => {
    if (planta) {
      res.send(views.createDetailPage(planta));
    } else {
      res.send(views.errorPage())
    }
  });
}
