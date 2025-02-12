package com.DGI.DSF.actionnaire;

import com.DGI.DSF.entreprise.Entreprise;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
public class EntrepriseController {
    private final ActionnaireServiceApi actionnaireServiceApi;

    public EntrepriseController(ActionnaireServiceApi actionnaireServiceApi) {
        this.actionnaireServiceApi = actionnaireServiceApi;
    }


    @PostMapping(value = "/actionnaires",consumes = MediaType.APPLICATION_JSON_VALUE)
    public Actionnaire save(@RequestBody Actionnaire actionnaire)
    {
        return actionnaireServiceApi.save(actionnaire);
    }
    @GetMapping(value = "/actionnaires/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public Optional<Actionnaire> RechercheParId(@PathVariable int id)
    {
        return  actionnaireServiceApi.findById(id);
    }
    @GetMapping("/actionnaires")
    public List<Actionnaire> RechercherTout()
    {
        return actionnaireServiceApi.findAll();
    }

    @DeleteMapping("/actionnaires/{id}")
    public void supprimerParId(@PathVariable int id){
        actionnaireServiceApi.deleteById(id);
    }
}
