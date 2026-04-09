using TaskManager.Application.DTOs.Client;
using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Services;

public interface IClientService
{
    Task<IEnumerable<Client>> GetAllAsync();
    Task<Client?> GetByIdAsync(int id);
    Task<Client> CreateAsync(CreateClientDto dto);
    Task<Client?> UpdateAsync(int id, CreateClientDto dto);
    Task<bool> DeleteAsync(int id);
}
