package com.DGI.DSF.actionnaire;

import com.DGI.DSF.entreprise.Entreprise;

import java.util.List;
import java.util.Optional;

public interface ActionnaireServiceApi {
    public Actionnaire save(Actionnaire actionnaire);
    public Optional<Actionnaire> findById(Integer id);
    public List<Actionnaire> findAll();
    public void deleteById(Integer id);
    public Actionnaire update(Integer id);
}
