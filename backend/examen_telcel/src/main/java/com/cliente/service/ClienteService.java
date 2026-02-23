package com.cliente.service;

import java.util.List;
import java.util.Optional;

import com.cliente.modelo.Cliente;

public interface ClienteService {

	public List<Cliente> listarclient();
	public Optional<Cliente> getclient(int id);
	public Cliente saveCliente(Cliente cliente);
	public void delete(int id);
}
