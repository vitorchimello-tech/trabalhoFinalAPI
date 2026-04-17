package com.biblioteca.api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LivroService {

    @Autowired
    private LivroRepository repository;

    public List<Livro> listar() {
        return repository.findAll();
    }

    public Livro salvar(Livro livro) {
        return repository.save(livro);
    }
    public Livro buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Livro não encontrado"));
    }
    public Livro atualizar(Long id, Livro livro) {
        Livro existente = buscarPorId(id);

        existente.setTitulo(livro.getTitulo());
        existente.setGenero(livro.getGenero());

        return repository.save(existente);
    }
    public void deletar(Long id) {
        repository.deleteById(id);
    }

}