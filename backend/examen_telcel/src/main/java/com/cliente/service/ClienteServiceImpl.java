package com.cliente.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cliente.modelo.Cliente;
import com.cliente.repository.ClienteRepository;

@Service
public class ClienteServiceImpl implements ClienteService {

	@Autowired
	private ClienteRepository repository;

	@Override
	public List<Cliente> listarclient() {
		
		return (List<Cliente>) repository.findAll();
	}

	@Override
	public Optional<Cliente> getclient(int id) {
		
		return repository.findById(id);
	}

	@Override
	public Cliente saveCliente(Cliente cliente) {
		repository.save(cliente);
		return cliente;
	}

	@Override
	public void delete(int id) {
		repository.deleteById(id);
		
	}
	
	
}
