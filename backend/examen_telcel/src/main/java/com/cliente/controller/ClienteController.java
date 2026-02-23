package com.cliente.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cliente.modelo.Cliente;
import com.cliente.service.ClienteService;


import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping({"/cliente"})
@RequiredArgsConstructor
public class ClienteController {


	private final ClienteService service;
	
	@GetMapping("/listar")
	public List<Cliente> listarClien(){
		List<Cliente> cliente = (List<Cliente>) service.listarclient();
		return cliente;
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Cliente> getClientById(@PathVariable int id){
		Optional<Cliente> cliente = service.getclient(id);
		if (cliente.isPresent()) {
			return ResponseEntity.ok(cliente.get());
		}else {
			return ResponseEntity.notFound().build();
		}
	}
	
	@PostMapping("/agregar")
	public ResponseEntity<Cliente> saveClient(@RequestBody Cliente cliente){
		cliente = service.saveCliente(cliente);
		return new ResponseEntity<>(cliente,HttpStatus.CREATED);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Cliente> updateClient(@RequestBody Cliente cliente,
			@PathVariable int id){
		cliente.setId(id);
		cliente = service.saveCliente(cliente);
		return new ResponseEntity<>(cliente,HttpStatus.CREATED);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteClient(@PathVariable int id){
		Optional<Cliente> cliente = service.getclient(id);
		if (cliente.isPresent()) {
			service.delete(id);
			return ResponseEntity.ok().build();
		}else {
			return ResponseEntity.notFound().build();
		}
	}
}
