package com.cliente.modelo;



import java.time.LocalDate;
import java.time.Period;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
@Table(name = "DATOS_DEL_CLIENTE")
public class Cliente {

	@Id
	@Column(name = "ID")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@Column(name = "NOMBRE")
	private  String nombre;
	
	@Column(name = "AP_PATERNO")
	@JsonProperty("ap_paterno")
	private String ap_paterno;
	
	@Column(name = "AP_MATERNO")
	@JsonProperty("ap_materno")
	private String ap_materno;
	
	@Column(name = "FECHA_NACIMIENTO")
	@JsonFormat(pattern = "yyyy-MM-dd")
	private LocalDate fecha_nacimiento;
	
	@Column(name = "CELULAR")
	private String celular;
	
	@Column(name = "CORREO")
	private String correo;
	
	@Column(name = "NSS")
	private String nss;
	

	@Column(name = "CURP")
	private String curp;
	
	@Transient
	private int edad;
	@JsonProperty("edad")
	public int getEdad() {
		if(this.fecha_nacimiento == null) return 0;
		return Period.between(this.fecha_nacimiento, LocalDate.now()).getYears();
	}
}
