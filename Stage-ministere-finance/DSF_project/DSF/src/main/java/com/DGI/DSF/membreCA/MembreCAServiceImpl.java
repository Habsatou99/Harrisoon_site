package com.DGI.DSF.actionnaire;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class ActionnaireServiceImpl implements ActionnaireServiceApi{
    public final ActionnaireRepository actionnaireRepository;

    public ActionnaireServiceImpl(ActionnaireRepository actionnaireRepository) {
        this.actionnaireRepository = actionnaireRepository;
    }

    @Override
    public Actionnaire save(Actionnaire actionnaire) {
        return actionnaireRepository.save(actionnaire);
    }

    @Override
    public Optional<Actionnaire> findById(Integer id) {
        return actionnaireRepository.findById(id);
    }

    @Override
    public List<Actionnaire> findAll() {
        return actionnaireRepository.findAll();
    }

    @Override
    public void deleteById(Integer id) {
        actionnaireRepository.deleteById(id);

    }

    @Override
    public Actionnaire update(Integer id) {
        return null;
    }
}
