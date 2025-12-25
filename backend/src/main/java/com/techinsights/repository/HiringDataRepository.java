package com.techinsights.repository;

import com.techinsights.model.HiringData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HiringDataRepository extends JpaRepository<HiringData, Long> {
    List<HiringData> findByCompanyIdOrderByYearAsc(Long companyId);
}